import { test } from "node:test";
import assert from "node:assert/strict";
import { newFloor, type Building, type Vec2 } from "./model.ts";
import { shellElevation, shellFloor, shellOf } from "./m3d-floors.ts";

const room = (id: string, pts: Vec2[]) => ({
  id,
  name: id,
  area_id: null,
  points: pts,
  floor_material: "wood",
});

function house(): Building {
  const g = newFloor("g", "RDC", 0);
  // an L of three rooms: two side by side and one below the left one
  g.rooms = [
    room("a", [
      [0, 0],
      [4, 0],
      [4, 3],
      [0, 3],
    ]),
    room("b", [
      [4, 0],
      [9, 0],
      [9, 3],
      [4, 3],
    ]),
    room("c", [
      [0, 3],
      [4, 3],
      [4, 7],
      [0, 7],
    ]),
  ] as never;
  g.openings = [{ id: "o" }] as never;
  const u = newFloor("u", "1er", 2.75);
  return {
    floors: [g, u],
    settings: { wall_exterior: 0.3, wall_interior: 0.1 },
  } as unknown as Building;
}

test("outline of a floor: the outer room edges only (an L has 6 corners)", () => {
  const pts = shellOf(house().floors[0])!;
  assert.equal(pts.length, 6);
  const xs = pts.map((p) => p[0]);
  const zs = pts.map((p) => p[1]);
  assert.deepEqual(
    [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)],
    [0, 9, 0, 7],
  );
});

test("a basement goes under the lowest floor, an attic over the highest", () => {
  const b = house();
  assert.equal(shellElevation(b.floors, true, 2.5), -2.75);
  assert.equal(shellElevation(b.floors, false, 2.5), 5.5);
});

test("shell floor: one room with the outline, nothing else", () => {
  const f = shellFloor(house(), "g", true, "s", "r", "Sous-sol")!;
  assert.equal(f.rooms.length, 1);
  assert.equal(f.rooms[0].points.length, 6);
  assert.equal(f.openings.length, 0);
  assert.equal(f.elevation, -2.75);
  assert.equal(shellFloor(house(), "u", true, "s", "r", "x"), null);
});
