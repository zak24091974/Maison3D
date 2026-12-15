import { test } from "node:test";
import assert from "node:assert/strict";
import { newFloor, type Building, type Vec2 } from "./model.ts";
import {
  freeWallOutline,
  shellElevation,
  shellFloor,
  shellOf,
} from "./m3d-floors.ts";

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

test("a floor of walls drawn one by one gives its outline too (inner face, inner walls and stubs left out)", () => {
  const w = (a: Vec2, b: Vec2) => ({ id: "w", a, b, thickness: 0.2 });
  // an L of centre lines, corners drawn a little past each other, an inner wall in a T and a loose stub
  const walls = [
    w([0, 0], [8.05, 0]),
    w([8, -0.05], [8, 4]),
    w([8, 4], [4, 4]),
    w([4, 4], [4, 7]),
    w([4, 7], [0, 7]),
    w([0, 7], [0, 0]),
    w([4, 0], [4, 4]),
    w([6, 4], [6, 5.5]),
  ];
  const o = freeWallOutline(walls)!;
  assert.equal(o.length, 6);
  const xs = o.map((p) => p[0]);
  const zs = o.map((p) => p[1]);
  assert.ok(
    Math.abs(Math.min(...xs) - 0.1) < 0.02 &&
      Math.abs(Math.max(...xs) - 7.9) < 0.06,
  );
  assert.ok(
    Math.abs(Math.min(...zs) - 0.1) < 0.06 &&
      Math.abs(Math.max(...zs) - 6.9) < 0.02,
  );
  const f = newFloor("s", "Sous-sol", 0);
  f.walls = walls as never;
  const b = { floors: [f] } as unknown as Building;
  const up = shellFloor(b, "s", false, "n", "r", "RDC")!;
  assert.equal(up.rooms.length, 1);
  assert.equal(up.rooms[0].points.length, 6);
  assert.ok(shellOf(f));
});
