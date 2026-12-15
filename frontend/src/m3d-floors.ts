// Maison 3D – a new floor started from another one's outline: the outer walls of that floor as one room, without
// its inner walls, rooms, openings, furniture or devices (a basement under the ground floor, an attic above it).

import {
  newFloor,
  type Building,
  type Floor,
  type M3dFloor,
  type Room,
  type Vec2,
} from "./model.ts";
import { floorOutline } from "./roof-sections.ts";
import { wallOutline, wallRing, wallsFirst } from "./m3d-wallrooms.ts";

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

/** The outline of walls drawn one by one (a floor without rooms), at their inner faces as rooms are drawn. */
export function freeWallOutline(
  walls: readonly { a: Vec2; b: Vec2; thickness?: number | null }[],
): Vec2[] | null {
  return walls.length >= 3 ? wallOutline(walls, 0.12, "inner") : null;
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
  // a floor drawn walls first gives walls first: its outer walls, one by one, and the room laid inside them
  const ring = wallsFirst(src)
    ? wallRing(src.walls ?? [], b.settings?.wall_interior ?? 0.12)
    : null;
  if (ring) {
    const n = ring.points.length;
    floor.walls = ring.points.map((p, i) => ({
      id: `${id}_w${i}`,
      a: [p[0], p[1]] as Vec2,
      b: [ring.points[(i + 1) % n][0], ring.points[(i + 1) % n][1]] as Vec2,
      thickness: Math.round(ring.halves[i] * 2000) / 1000,
    }));
    room.m3d_zone = true;
  }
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
