// Maison 3D: the day's prayer times from Home Assistant sensors (Mawaqit, MasjidBox, Islamic Prayer Times …) and
// the next one, for the 3D view's corner. Pure logic: see prayers.test.ts.

import type { HassEntity, HomeAssistant } from "./types.ts";

export type PrayerMode = "off" | "next" | "all";
export type PrayerKey = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";

export const PRAYER_KEYS: readonly PrayerKey[] = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

const MATCH: Record<PrayerKey, RegExp> = {
  fajr: /fajr|fadjr|sobh|subh/,
  dhuhr: /dhuhr|dhohr|dohr|zuhr|zohr|duhr|dhur/,
  asr: /(^|[^a-z])asr/,
  maghrib: /maghrib|maghreb|magrib/,
  isha: /isha|icha/,
};
/** Sensors that are not one of the five times of the day (or a sum of them). */
const SKIP = /next|prochain|jumu|joumou|shuruq|chourouk|sunrise|lever|midnight|minuit|tarawih|eid|last_third|imsak|remaining|countdown|restant/;
const IQAMA = /iqama|iqamah|jamaa|jamaat|jama_a/;

export interface PrayerTime {
  key: PrayerKey;
  /** The adhan (call), ms since epoch – the next time it comes when today's has passed. */
  at: number;
  /** The iqama at the mosque, when a sensor gives it. */
  iqama?: number;
}

/** A time from a sensor state: a timestamp (ISO) or "HH:MM[:SS]" today; null when it is neither. */
export function parseTime(state: string | undefined, now: number): number | null {
  if (!state || state === "unknown" || state === "unavailable") return null;
  const hm = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(state.trim());
  if (hm) {
    const d = new Date(now);
    d.setHours(Number(hm[1]), Number(hm[2]), Number(hm[3] ?? 0), 0);
    return d.getTime();
  }
  if (/^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(state)) {
    const t = Date.parse(state.replace(" ", "T"));
    return Number.isFinite(t) ? t : null;
  }
  return null;
}

/** Moves a time of day that has passed to its next coming (the same time tomorrow and on). */
function upcoming(t: number, now: number): number {
  let x = t;
  // a timestamp from yesterday or earlier today: the next day's at the same time
  while (x <= now - 60_000) x += 86_400_000;
  return x;
}

function keyOf(e: HassEntity): PrayerKey | null {
  const id = `${e.entity_id} ${String(e.attributes.friendly_name ?? "")}`.toLowerCase();
  if (SKIP.test(id)) return null;
  for (const k of PRAYER_KEYS) if (MATCH[k].test(id)) return k;
  return null;
}

/**
 * The five times of the day, in the order they come from now: from the sensors given, or – without a list –
 * found among all sensors by their names. A sensor named "iqama" gives the iqama of its prayer.
 */
export function prayerTimes(hass: HomeAssistant, entities: readonly string[] | null | undefined, now: number): PrayerTime[] {
  const ids = entities?.length ? entities : Object.keys(hass.states).filter((id) => id.startsWith("sensor."));
  const adhan = new Map<PrayerKey, number>();
  const iqama = new Map<PrayerKey, number>();
  for (const id of ids) {
    const e = hass.states[id];
    if (!e) continue;
    const k = keyOf(e);
    if (!k) continue;
    const t = parseTime(e.state, now);
    if (t === null) continue;
    const isIqama = IQAMA.test(`${id} ${String(e.attributes.friendly_name ?? "")}`.toLowerCase());
    const map = isIqama ? iqama : adhan;
    if (!map.has(k)) map.set(k, t);
  }
  const out: PrayerTime[] = [];
  for (const k of PRAYER_KEYS) {
    const a = adhan.get(k) ?? iqama.get(k);
    if (a === undefined) continue;
    const at = upcoming(a, now);
    const iq = iqama.get(k);
    out.push(adhan.has(k) && iq !== undefined ? { key: k, at, iqama: upcoming(iq, now) } : { key: k, at });
  }
  return out.sort((x, y) => x.at - y.at);
}

/** "1 h 05", "12 min" – how long until a time. */
export function untilText(ms: number): string {
  const min = Math.max(0, Math.round(ms / 60_000));
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`;
}

/** Maison 3D: the call to prayer that sounded less than `minutes` ago, and how long is left of that window. */
export function adhanNow(times: readonly PrayerTime[], now: number, minutes: number): { key: PrayerKey; left: number } | null {
  const span = minutes * 60_000;
  for (const p of times) {
    const last = p.at <= now ? p.at : p.at - 86_400_000;
    if (now - last >= 0 && now - last < span) return { key: p.key, left: span - (now - last) };
  }
  return null;
}
