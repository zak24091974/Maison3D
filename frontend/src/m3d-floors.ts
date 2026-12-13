// Maison 3D – a new floor started from another one's outline: the outer walls of that floor as one room, without
// its inner walls, rooms, openings, furniture or devices (a basement under the ground floor, an attic above it).

import {
  newFloor,
  type Building,
  type Floor,
  type Room,
  type Vec2,
} from "./model.ts";
import { floorOutline } from "./roof-sections.ts";

/** Gap between two floors (the slab), as for a floor added on top. */
export const SLAB = 0.25;

/** The room-edge outline of a floor (exterior walls chained, inner ones dropped), or null where they do not close. */
export function shellOf(floor: Floor): Vec2[] | null {
  const free = floor.walls ?? [];
  const loop =
    floorOutline(floor.rooms, free, 0, 0) ??
    floorOutline(floor.rooms, free, 0, 0, true);
  return loop
    ? loop.map(
        ([x, z]) =>
          [Math.round(x * 1000) / 1000, Math.round(z * 1000) / 1000] as Vec2,
      )
    : null;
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
