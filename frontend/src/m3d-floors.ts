// Maison 3D – a new floor started from another one's outline: the outer walls of that floor as one room, without
// its inner walls, rooms, openings, furniture or devices (a basement under the ground floor, an attic above it).

import {
  newFloor,
  polygonArea,
  type Building,
  type Floor,
  type M3dFloor,
  type Room,
  type Vec2,
} from "./model.ts";
import { floorOutline, offsetPolygon } from "./roof-sections.ts";

/** Gap between two floors (the slab), as for a floor added on top. */
export const SLAB = 0.25;

/** The room-edge outline of a floor (exterior walls chained, inner ones dropped), or null where they do not close. */
export function shellOf(floor: Floor): Vec2[] | null {
  const free = floor.walls ?? [];
  const loop =
    (floor.rooms.length
      ? (floorOutline(floor.rooms, free, 0, 0) ??
        floorOutline(floor.rooms, free, 0, 0, true))
      : null) ?? freeWallOutline(free);
  return loop
    ? loop.map(
        ([x, z]) =>
          [Math.round(x * 1000) / 1000, Math.round(z * 1000) / 1000] as Vec2,
      )
    : null;
}

/** Whether a floor has something to take an outline from: rooms, or walls drawn one by one. */
export function hasShell(floor: Floor): boolean {
  return floor.rooms.length > 0 || (floor.walls ?? []).length >= 3;
}

/**
 * The outline of walls drawn one by one (a floor without rooms): their centre lines become a graph (ends that nearly
 * meet joined, an end on another wall splits it), loose ends are pruned, and the outer face is walked; the result is
 * the inner face, half a wall in from the centre lines, as rooms are drawn.
 */
export function freeWallOutline(
  walls: readonly { a: Vec2; b: Vec2; thickness?: number | null }[],
): Vec2[] | null {
  if (walls.length < 3) return null;
  const thick = walls.reduce((t, w) => Math.max(t, w.thickness ?? 0.12), 0);
  const snap = Math.max(0.05, thick * 1.2);
  const pts: Vec2[] = [];
  const idx = (p: Vec2): number => {
    const i = pts.findIndex(
      (q) => Math.hypot(q[0] - p[0], q[1] - p[1]) <= snap,
    );
    if (i >= 0) return i;
    pts.push([p[0], p[1]]);
    return pts.length - 1;
  };
  let segs: [number, number][] = walls
    .map((w) => [idx(w.a), idx(w.b)] as [number, number])
    .filter(([a, b]) => a !== b);
  // a point lying on another wall (a T, or a corner drawn past the wall end) splits that wall
  for (let changed = true; changed;) {
    changed = false;
    for (let s = 0; s < segs.length && !changed; s++) {
      const [ia, ib] = segs[s];
      const a = pts[ia];
      const b = pts[ib];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const len2 = dx * dx + dz * dz;
      for (let k = 0; k < pts.length; k++) {
        if (k === ia || k === ib) continue;
        const t = ((pts[k][0] - a[0]) * dx + (pts[k][1] - a[1]) * dz) / len2;
        if (t <= 0.001 || t >= 0.999) continue;
        if (
          Math.hypot(a[0] + dx * t - pts[k][0], a[1] + dz * t - pts[k][1]) >
          snap
        )
          continue;
        segs.splice(s, 1, [ia, k], [k, ib]);
        changed = true;
        break;
      }
    }
  }
  const keyOf = (a: number, b: number) => (a < b ? `${a}:${b}` : `${b}:${a}`);
  segs = [...new Map(segs.map((s) => [keyOf(s[0], s[1]), s])).values()];
  // loose ends (a stub, a half-height wall standing alone) cannot be on a closed outline
  for (let pruned = true; pruned;) {
    pruned = false;
    const deg = new Map<number, number>();
    for (const [a, b] of segs)
      for (const v of [a, b]) deg.set(v, (deg.get(v) ?? 0) + 1);
    const kept = segs.filter(([a, b]) => deg.get(a)! > 1 && deg.get(b)! > 1);
    if (kept.length !== segs.length) {
      segs = kept;
      pruned = true;
    }
  }
  if (segs.length < 3) return null;
  // faces of the plan graph: from each directed edge, turn as far as possible at every corner; the outline is the
  // face with the largest area (the outer face, walked the other way round)
  const out = new Map<number, number[]>();
  for (const [a, b] of segs) {
    out.set(a, [...(out.get(a) ?? []), b]);
    out.set(b, [...(out.get(b) ?? []), a]);
  }
  const ang = (from: number, to: number) =>
    Math.atan2(pts[to][1] - pts[from][1], pts[to][0] - pts[from][0]);
  const used = new Set<string>();
  let best: Vec2[] | null = null;
  for (const [a, b] of segs)
    for (const [u0, v0] of [
      [a, b],
      [b, a],
    ]) {
      if (used.has(`${u0}>${v0}`)) continue;
      const face: Vec2[] = [];
      let u = u0;
      let v = v0;
      for (let guard = 0; guard < segs.length * 2 + 2; guard++) {
        used.add(`${u}>${v}`);
        face.push(pts[u]);
        const back = ang(v, u);
        // the next edge: the smallest turn counter-clockwise from the way back
        let pick = -1;
        let bestTurn = Infinity;
        for (const w of out.get(v) ?? []) {
          if (w === u && (out.get(v) ?? []).length > 1) continue;
          let turn = ang(v, w) - back;
          while (turn <= 1e-9) turn += Math.PI * 2;
          if (turn < bestTurn) {
            bestTurn = turn;
            pick = w;
          }
        }
        if (pick < 0) break;
        u = v;
        v = pick;
        if (u === u0 && v === v0) break;
      }
      if (
        face.length >= 3 &&
        (!best || Math.abs(polygonArea(face)) > Math.abs(polygonArea(best)))
      )
        best = face;
    }
  if (!best) return null;
  const clean = best.filter((q, i) => {
    const p = best![(i + best!.length - 1) % best!.length];
    const r = best![(i + 1) % best!.length];
    return (
      Math.abs((q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0])) >
      1e-6
    );
  });
  return clean.length >= 3 ? offsetPolygon(clean, -thick / 2) : null;
}

/** Where a floor of `height` goes: on top of the highest floor, or under the lowest one. */
export function shellElevation(
  floors: Floor[],
  below: boolean,
  height: number,
): number {
  if (!floors.length) return 0;
  const r = (v: number) => Math.round(v * 100) / 100;
  if (below)
    return r(Math.min(...floors.map((f) => f.elevation)) - height - SLAB);
  const top = floors.reduce((t, f) => (f.elevation > t.elevation ? f : t));
  return r(top.elevation + top.height + SLAB);
}

/** A new floor with the outline of `sourceId` as its one room, above the house or below it; null without an outline. */
export function shellFloor(
  b: Building,
  sourceId: string,
  below: boolean,
  id: string,
  roomId: string,
  name: string,
): Floor | null {
  const src = b.floors.find((f) => f.id === sourceId);
  if (!src) return null;
  const points = shellOf(src);
  if (!points) return null;
  const height = src.height;
  const floor = newFloor(id, name, shellElevation(b.floors, below, height));
  floor.height = height;
  floor.cut_height = src.cut_height;
  const room: Room = {
    id: roomId,
    name,
    area_id: null,
    points,
    floor_material: below ? "concrete" : "wood",
  } as Room;
  floor.rooms = [room];
  return floor;
}

/** Ready-made floors offered in the editor (sizes in m). */
export const FLOOR_PRESETS: Record<string, M3dFloor> = {
  tile60: {
    pattern: "straight",
    tile_w: 0.6,
    tile_l: 0.6,
    joint: 0.003,
    joint_color: "#9a948c",
    color: "#d9d4cc",
    vary: 0.04,
  },
  tile30x60: {
    pattern: "offset",
    tile_w: 0.3,
    tile_l: 0.6,
    joint: 0.003,
    joint_color: "#8f8a83",
    color: "#cfc9c0",
    vary: 0.04,
  },
  tile120x60: {
    pattern: "offset_third",
    tile_w: 0.6,
    tile_l: 1.2,
    joint: 0.002,
    joint_color: "#8d8a86",
    color: "#bdb9b3",
    vary: 0.03,
  },
  tile_diag: {
    pattern: "diagonal",
    tile_w: 0.45,
    tile_l: 0.45,
    joint: 0.003,
    joint_color: "#9a948c",
    color: "#e2ddd5",
    vary: 0.04,
    angle: 45,
  },
  terracotta: {
    pattern: "straight",
    tile_w: 0.2,
    tile_l: 0.2,
    joint: 0.005,
    joint_color: "#c9bfb3",
    color: "#b4643f",
    vary: 0.12,
  },
  oak_planks: {
    pattern: "offset_third",
    tile_w: 0.18,
    tile_l: 1.2,
    joint: 0.001,
    joint_color: "#6b4d33",
    color: "#c09468",
    vary: 0.12,
  },
  oak_herringbone: {
    pattern: "herringbone",
    tile_w: 0.09,
    tile_l: 0.54,
    joint: 0.001,
    joint_color: "#6b4d33",
    color: "#c39a6e",
    vary: 0.14,
    angle: 45,
  },
  oak_chevron: {
    pattern: "chevron",
    tile_w: 0.1,
    tile_l: 0.6,
    joint: 0.001,
    joint_color: "#6b4d33",
    color: "#bf9466",
    vary: 0.12,
    angle: 0,
  },
};

/** Ready-made wall tiles (sizes in m). */
export const WALL_TILE_PRESETS: Record<string, M3dFloor> = {
  metro: {
    pattern: "offset",
    tile_w: 0.075,
    tile_l: 0.15,
    joint: 0.002,
    joint_color: "#cfcac2",
    color: "#f2efe9",
    vary: 0.04,
  },
  zellige: {
    pattern: "straight",
    tile_w: 0.1,
    tile_l: 0.1,
    joint: 0.002,
    joint_color: "#d6d2cb",
    color: "#3f7d84",
    vary: 0.12,
  },
  square20: {
    pattern: "straight",
    tile_w: 0.2,
    tile_l: 0.2,
    joint: 0.002,
    joint_color: "#c9c5be",
    color: "#e9e7e2",
    vary: 0.03,
  },
  large30x60: {
    pattern: "offset",
    tile_w: 0.3,
    tile_l: 0.6,
    joint: 0.002,
    joint_color: "#a8a49e",
    color: "#cfcbc4",
    vary: 0.03,
  },
  chevron_tile: {
    pattern: "chevron",
    tile_w: 0.075,
    tile_l: 0.3,
    joint: 0.002,
    joint_color: "#d0ccc5",
    color: "#eeeae3",
    vary: 0.04,
  },
};
