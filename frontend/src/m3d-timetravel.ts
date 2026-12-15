// Maison 3D – our own time travel, written for this fork (NeonPlan's Pro time travel is not used): the history of
// every entity the plan shows is loaded from Home Assistant's recorder once, and a slider rebuilds the states of
// any moment as a read-only copy of hass that the 3D view draws like the live one. Nothing is switched: the copy's
// services do nothing.

import type { Building } from "./model.ts";
import { detectKind, detectorsOf, placedCameras } from "./m3d-cameras.ts";
import type { HassEntity, HomeAssistant } from "./types.ts";

export type TTRange = "6h" | "24h" | "7d";
export const TT_RANGES: Record<TTRange, number> = {
  "6h": 6 * 3600_000,
  "24h": 24 * 3600_000,
  "7d": 7 * 24 * 3600_000,
};
/** Measured values (power, temperature …) are kept at most once per this many ms – they can tick every second. */
export const SENSOR_STEP = 5 * 60_000;
/** Most event marks under the slider. */
export const MAX_MARKS = 400;

export interface TTChange {
  t: number;
  state: string;
  attributes?: Record<string, unknown>;
}
export type TTHistory = Map<string, TTChange[]>;

export type MarkKind = "open" | "motion" | "light" | "alarm" | "person" | "vehicle" | "animal" | "ring";
/** Marks told by an icon above the bar (what a camera saw). */
export const EVENT_MARKS = new Set<MarkKind>(["person", "vehicle", "animal", "ring"]);
export interface TTMark {
  t: number;
  kind: MarkKind;
  entity: string;
}

const ENTITY_ID = /^[a-z_]+\.[a-z0-9_]+$/;

/** Every entity the plan refers to (placements, openings, furniture, settings …) that Home Assistant knows, plus the sun. */
export function entitiesOfBuilding(
  b: Building,
  hass: Pick<HomeAssistant, "states"> & Partial<Pick<HomeAssistant, "entities">>,
): string[] {
  const out = new Set<string>();
  const walk = (v: unknown): void => {
    if (typeof v === "string") {
      if (ENTITY_ID.test(v) && hass.states[v]) out.add(v);
    } else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(b);
  // what the cameras detect, found on their device (not written in the plan)
  for (const { p } of placedCameras(b)) for (const d of detectorsOf(hass as HomeAssistant, p)) if (hass.states[d.id]) out.add(d.id);
  if (hass.states["sun.sun"]) out.add("sun.sun");
  return [...out].sort();
}

/** Measured values: their history is loaded lighter (no attributes, thinned out). */
export function isMeasured(id: string): boolean {
  return id.startsWith("sensor.");
}

interface RawRow {
  s: string;
  a?: Record<string, unknown>;
  lu: number;
  lc?: number;
}

/** Rows of the recorder's compressed answer to our changes, oldest first; measured values thinned to one per step. */
export function fromRecorder(
  rows: RawRow[] | undefined,
  thin: boolean,
): TTChange[] {
  const out: TTChange[] = [];
  let last: TTChange | undefined;
  for (const r of rows ?? []) {
    const t = Math.round((r.lc ?? r.lu) * 1000);
    const c: TTChange = { t, state: r.s, ...(r.a ? { attributes: r.a } : {}) };
    if (last && last.state === c.state && !c.attributes) continue;
    if (thin && last && t - last.t < SENSOR_STEP && out.length > 1) {
      out[out.length - 1] = c;
      last = c;
      continue;
    }
    out.push(c);
    last = c;
  }
  return out;
}

/** Loads the history of `ids` between start and end (ms) from Home Assistant's recorder. */
export async function loadHistory(
  hass: HomeAssistant,
  ids: string[],
  start: number,
  end: number,
): Promise<TTHistory> {
  const out: TTHistory = new Map();
  const ask = async (list: string[], light: boolean) => {
    if (!list.length) return;
    const res = await hass.callWS<Record<string, RawRow[]>>({
      type: "history/history_during_period",
      start_time: new Date(start).toISOString(),
      end_time: new Date(end).toISOString(),
      entity_ids: list,
      include_start_time_state: true,
      significant_changes_only: light,
      minimal_response: light,
      no_attributes: light,
    });
    for (const id of list) out.set(id, fromRecorder(res?.[id], light));
  };
  await Promise.all([
    ask(
      ids.filter((id) => !isMeasured(id)),
      false,
    ),
    ask(ids.filter(isMeasured), true),
  ]);
  return out;
}

/** The last change at or before t (the first one if t lies before it), or null without any. */
export function changeAt(
  list: TTChange[] | undefined,
  t: number,
): TTChange | null {
  if (!list?.length) return null;
  let lo = 0;
  let hi = list.length - 1;
  if (t < list[0].t) return list[0];
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (list[mid].t <= t) lo = mid;
    else hi = mid - 1;
  }
  return list[lo];
}

const noop = async () => undefined;
const shown = new WeakMap<TTChange, { live: HassEntity; entity: HassEntity }>();

/**
 * A read-only copy of hass at moment t: every entity with a history takes its state then (attributes too, where the
 * recorder kept them; else the live ones), the others stay live. Services do nothing.
 */
export function hassAt(
  live: HomeAssistant,
  hist: TTHistory,
  t: number,
): HomeAssistant {
  const states: Record<string, HassEntity> = { ...live.states };
  for (const [id, list] of hist) {
    const c = changeAt(list, t);
    const now = live.states[id];
    if (!c || !now) continue;
    // the same past state stays the same object, so the view sees only what really changed between two moments
    const kept = shown.get(c);
    if (kept && kept.live === now) {
      states[id] = kept.entity;
      continue;
    }
    const at = new Date(c.t).toISOString();
    const entity = {
      ...now,
      state: c.state,
      attributes: c.attributes ?? now.attributes,
      last_changed: at,
      last_updated: at,
    };
    shown.set(c, { live: now, entity });
    states[id] = entity;
  }
  return { ...live, states, callService: noop };
}

/** What a change means for the marks under the slider (null: nothing worth a mark). */
export function markOf(
  id: string,
  from: string | undefined,
  to: string,
  attributes?: Record<string, unknown>,
): MarkKind | null {
  const domain = id.split(".")[0];
  if (domain === "binary_sensor") {
    if (to !== "on" || from === "on") return null;
    const dc = String(attributes?.device_class ?? "");
    if (
      /door|window|opening|garage/.test(dc) ||
      /door|window|fenetre|porte|tur|fenster|contact/.test(id)
    )
      return "open";
    if (/smoke|gas|moisture|safety|problem|tamper/.test(dc)) return "alarm";
    // what a camera saw (by its name, like the camera cockpit): a person, a vehicle, an animal, the doorbell
    const kind = detectKind({ attributes: attributes ?? {} } as HassEntity, id);
    if (kind === "person" || kind === "vehicle" || kind === "animal" || kind === "ring") return kind;
    if (
      /motion|occupancy|presence|person|moving/.test(dc) ||
      /motion|person|presence|mouvement/.test(id)
    )
      return "motion";
    return null;
  }
  if (domain === "cover")
    return to === "open" && from !== "open" ? "open" : null;
  if (domain === "lock")
    return to === "unlocked" && from !== "unlocked" ? "open" : null;
  if (domain === "light") return to === "on" && from !== "on" ? "light" : null;
  if (domain === "alarm_control_panel")
    return to === "triggered" ? "alarm" : null;
  return null;
}

/** The moments under the slider where something happened (oldest first, at most MAX_MARKS, the alarms kept first). */
export function marksOf(hist: TTHistory, start: number, end: number): TTMark[] {
  const out: TTMark[] = [];
  for (const [id, list] of hist) {
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (c.t < start || c.t > end) continue;
      const kind = markOf(id, list[i - 1]?.state, c.state, c.attributes);
      if (kind) out.push({ t: c.t, kind, entity: id });
    }
  }
  out.sort((a, b) => a.t - b.t);
  if (out.length <= MAX_MARKS) return out;
  const alarms = out.filter((m) => m.kind === "alarm");
  const rest = out.filter((m) => m.kind !== "alarm");
  const step = rest.length / Math.max(1, MAX_MARKS - alarms.length);
  const kept = rest.filter(
    (_, i) => Math.floor(i / step) !== Math.floor((i - 1) / step),
  );
  return [...alarms, ...kept].sort((a, b) => a.t - b.t);
}

/** The next / previous mark from t (for the ⏮ ⏭ buttons), or null. */
export function nextMark(
  marks: TTMark[],
  t: number,
  dir: 1 | -1,
): TTMark | null {
  if (dir > 0) return marks.find((m) => m.t > t + 500) ?? null;
  for (let i = marks.length - 1; i >= 0; i--)
    if (marks[i].t < t - 500) return marks[i];
  return null;
}
