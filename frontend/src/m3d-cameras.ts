// Maison 3D – our camera cockpit, written for this fork: a camera's battery (and the colour it gives the pin),
// what its sensors detect right now, the motion trail of the last half hour and the doorbell. Works with any
// integration that gives a camera a device with sensors (Eufy Security, Reolink, Frigate …); every sensor can
// also be chosen by hand on the camera's placement.

import type { Building, Floor, Placement } from "./model.ts";
import type { HassEntity, HomeAssistant } from "./types.ts";

export type DetectKind =
  "person" | "vehicle" | "animal" | "motion" | "sound" | "ring";

export const BATTERY_LOW = 20;
export const BATTERY_WARN = 40;
/** Colours of a camera pin by its battery: low red, getting low amber. */
export const TONE_LOW = "#cc5446";
export const TONE_WARN = "#e0a030";

/** The other entities of an entity's device (from Home Assistant's registry). */
export function siblings(hass: HomeAssistant, entityId: string): string[] {
  const device = hass.entities?.[entityId]?.device_id;
  if (!device) return [];
  return Object.values(hass.entities ?? {})
    .filter((e) => e.device_id === device && e.entity_id !== entityId)
    .map((e) => e.entity_id);
}

/** A camera's battery sensor: the one set on its placement, else a battery sensor of its device, else by name. */
export function batterySensorOf(
  hass: HomeAssistant,
  p: Pick<Placement, "entity_id" | "m3d_battery">,
): string | null {
  if (p.m3d_battery === "none") return null;
  if (p.m3d_battery && hass.states[p.m3d_battery]) return p.m3d_battery;
  const isBattery = (id: string) =>
    id.startsWith("sensor.") &&
    (hass.states[id]?.attributes.device_class === "battery" ||
      /battery|batterie/.test(id));
  const own = siblings(hass, p.entity_id).find(isBattery);
  if (own) return own;
  const obj = p.entity_id.slice(p.entity_id.indexOf(".") + 1);
  const guess = [
    `sensor.${obj}_battery`,
    `sensor.${obj}_battery_level`,
    `sensor.${obj}_batterie`,
  ].find((id) => hass.states[id]);
  return guess ?? null;
}

/** The battery in percent, or null. */
export function batteryLevel(
  hass: HomeAssistant,
  id: string | null,
): number | null {
  if (!id) return null;
  const v = Number(hass.states[id]?.state);
  return Number.isFinite(v) ? Math.max(0, Math.min(100, v)) : null;
}

/** The colour a pin takes for a battery level (null: fine, no colour). */
export function batteryTone(
  level: number | null,
  low = BATTERY_LOW,
  warn = BATTERY_WARN,
): string | null {
  if (level === null) return null;
  if (level <= low) return TONE_LOW;
  if (level <= warn) return TONE_WARN;
  return null;
}

/** What a detection sensor reports, by its name or class. */
export function detectKind(
  e: HassEntity | undefined,
  id: string,
): DetectKind | null {
  const s = `${id} ${String(e?.attributes.friendly_name ?? "")}`.toLowerCase();
  if (/ring|sonnette|doorbell|klingel/.test(s)) return "ring";
  if (/person|personne|human|humain|face|visage/.test(s)) return "person";
  if (/vehicle|vehicule|véhicule|car\b|voiture/.test(s)) return "vehicle";
  if (/pet|animal|dog|chien|cat\b|chat\b/.test(s)) return "animal";
  if (/sound|son\b|cry|pleur|bruit/.test(s)) return "sound";
  const cls = String(e?.attributes.device_class ?? "");
  if (
    /motion|mouvement|occupancy|presence/.test(s) ||
    cls === "motion" ||
    cls === "occupancy" ||
    cls === "presence"
  )
    return "motion";
  return null;
}

/** A camera's detection sensors: the ones set on its placement, else the binary sensors of its device that detect something. */
export function detectorsOf(
  hass: HomeAssistant,
  p: Pick<Placement, "entity_id" | "m3d_detectors">,
): { id: string; kind: DetectKind }[] {
  const ids = p.m3d_detectors?.length
    ? p.m3d_detectors
    : siblings(hass, p.entity_id).filter((id) =>
        id.startsWith("binary_sensor."),
      );
  const out: { id: string; kind: DetectKind }[] = [];
  for (const id of ids) {
    const kind = detectKind(hass.states[id], id);
    if (kind) out.push({ id, kind });
  }
  return out;
}

/** The cameras placed in the plan, with their floor. */
export function placedCameras(
  b: Building | null | undefined,
): { p: Placement; floor: Floor }[] {
  const out: { p: Placement; floor: Floor }[] = [];
  for (const f of b?.floors ?? [])
    for (const p of f.placements ?? [])
      if (p.entity_id.startsWith("camera.")) out.push({ p, floor: f });
  return out;
}

/** Where a pin in front of a camera stands (along its view, a little below it). */
export function inFront(p: Placement, dist = 0.9): { x: number; z: number } {
  const a = ((p.rotation ?? 0) * Math.PI) / 180;
  return { x: p.x - Math.sin(a) * dist, z: p.z + Math.cos(a) * dist };
}

/** The doorbells: set on a camera's placement, else a ringing sensor or a doorbell event of a camera's device. */
export function doorbellsOf(
  hass: HomeAssistant,
  cams: { p: Placement }[],
): { id: string; camera: Placement }[] {
  const out: { id: string; camera: Placement }[] = [];
  for (const { p } of cams) {
    if (p.m3d_doorbell === "none") continue;
    if (p.m3d_doorbell && hass.states[p.m3d_doorbell]) {
      out.push({ id: p.m3d_doorbell, camera: p });
      continue;
    }
    for (const id of siblings(hass, p.entity_id)) {
      const e = hass.states[id];
      const ring =
        (id.startsWith("event.") &&
          e?.attributes.device_class === "doorbell") ||
        (id.startsWith("binary_sensor.") && detectKind(e, id) === "ring");
      if (ring) out.push({ id, camera: p });
    }
  }
  return out;
}

/** A doorbell rings now: a binary sensor on, or an event entity whose time just changed (within `withinMs`). */
export function ringing(
  e: HassEntity | undefined,
  now: number,
  withinMs = 15_000,
): boolean {
  if (!e) return false;
  if (e.entity_id.startsWith("binary_sensor.")) return e.state === "on";
  const t = Date.parse(e.state);
  return Number.isFinite(t) && now - t < withinMs;
}

export interface TrailPoint {
  x: number;
  z: number;
  floorId: string;
  at: number;
  id: string;
}

/**
 * The motion trail's sensors and where each stands: placed motion sensors at their spot, camera detectors in front
 * of their camera.
 */
export function trailSpots(
  hass: HomeAssistant,
  b: Building | null | undefined,
): Map<string, { x: number; z: number; floorId: string }> {
  const out = new Map<string, { x: number; z: number; floorId: string }>();
  for (const f of b?.floors ?? []) {
    for (const p of f.placements ?? []) {
      if (
        p.entity_id.startsWith("binary_sensor.") &&
        detectKind(hass.states[p.entity_id], p.entity_id) &&
        detectKind(hass.states[p.entity_id], p.entity_id) !== "ring"
      )
        out.set(p.entity_id, { x: p.x, z: p.z, floorId: f.id });
      if (p.entity_id.startsWith("camera.")) {
        const at = inFront(p, 0.9);
        for (const d of detectorsOf(hass, p))
          if (d.kind !== "ring") out.set(d.id, { ...at, floorId: f.id });
      }
    }
  }
  return out;
}

/** Turns Home Assistant's history (minimal response) into trail points: every time a sensor went on, oldest first. */
export function trailFrom(
  history: Record<string, { s: string; lu?: number; lc?: number }[]>,
  spots: Map<string, { x: number; z: number; floorId: string }>,
): TrailPoint[] {
  const out: TrailPoint[] = [];
  for (const [id, rows] of Object.entries(history)) {
    const at = spots.get(id);
    if (!at) continue;
    let prev = "off";
    for (const r of rows) {
      const t = (r.lc ?? r.lu ?? 0) * 1000;
      if (r.s === "on" && prev !== "on" && t) out.push({ ...at, at: t, id });
      prev = r.s;
    }
  }
  return out.sort((a, b) => a.at - b.at);
}

/**
 * A camera's picture of its last event (Eufy, Reolink, Frigate … give an image entity on the camera's device): the one
 * set on its placement, else an image entity of its device, else one named like the camera.
 */
export function eventImageOf(
  hass: HomeAssistant,
  p: Pick<Placement, "entity_id" | "m3d_event_image">,
): string | null {
  if (p.m3d_event_image === "none") return null;
  if (p.m3d_event_image && hass.states[p.m3d_event_image]) return p.m3d_event_image;
  const own = siblings(hass, p.entity_id).filter((id) => id.startsWith("image."));
  const named = (id: string) => /event|evenement|événement|snapshot|last|dernier/.test(id);
  if (own.length) return own.find(named) ?? own[0];
  const obj = p.entity_id.slice(p.entity_id.indexOf(".") + 1);
  return (
    [`image.${obj}_event_image`, `image.${obj}_event`, `image.${obj}_last_event`, `image.${obj}`].find(
      (id) => hass.states[id],
    ) ?? null
  );
}

/** The picture URL of an entity (an image or a camera), fresh with `bust`; null without one. */
export function pictureOf(hass: HomeAssistant, id: string | null, bust?: number): string | null {
  const pic = id ? (hass.states[id]?.attributes.entity_picture as string | undefined) : undefined;
  if (!pic) return null;
  if (pic.startsWith("data:") || bust === undefined) return pic;
  return `${pic}${pic.includes("?") ? "&" : "?"}m3d=${bust}`;
}

/** The camera whose detector (or doorbell) an entity is, with its placement. */
export function cameraOfDetector(
  hass: HomeAssistant,
  b: Building | null | undefined,
  detector: string,
): Placement | null {
  for (const { p } of placedCameras(b)) {
    if (p.m3d_doorbell === detector || detectorsOf(hass, p).some((d) => d.id === detector)) return p;
  }
  return null;
}
