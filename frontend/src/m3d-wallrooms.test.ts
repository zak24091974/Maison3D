import { test } from "node:test";
import assert from "node:assert/strict";
import type { Vec2 } from "./model.ts";
import {
  freeSpaces,
  insetPolygon,
  roomInWalls,
  wallSpaces,
} from "./m3d-wallrooms.ts";

const w = (a: Vec2, b: Vec2, thickness: number | null = 0.2) => ({
  a,
  b,
  thickness,
});
const box = (pts: Vec2[]) => {
  const xs = pts.map((p) => p[0]);
  const zs = pts.map((p) => p[1]);
  return [
    Math.min(...xs),
    Math.min(...zs),
    Math.max(...xs),
    Math.max(...zs),
  ].map((v) => Math.round(v * 100) / 100);
};

// an 8 x 6 house, a 10 cm partition at x = 4 and, in the right half, one at z = 3 (a T on the partition)
const house = [
  w([0, 0], [8.1, 0]),
  w([8, -0.1], [8, 6]),
  w([8, 6], [0, 6]),
  w([0, 6], [0, 0]),
  w([4, 0], [4, 6], 0.1),
  w([4, 3], [8, 3], 0.1),
  w([1, 1], [2, 1]), // a loose stub
];

test("each closed space of walls drawn one by one is found once", () => {
  assert.equal(wallSpaces(house, 0.1).length, 3);
});

test("a room fills its space up to the walls' inner faces", () => {
  assert.deepEqual(
    box(roomInWalls(house, 0.1, [1, 3])!),
    [0.1, 0.1, 3.95, 5.9],
  );
  assert.deepEqual(
    box(roomInWalls(house, 0.1, [6, 1])!),
    [4.05, 0.1, 7.9, 2.95],
  );
  assert.deepEqual(
    box(roomInWalls(house, 0.1, [6, 5])!),
    [4.05, 3.05, 7.9, 5.9],
  );
  assert.equal(roomInWalls(house, 0.1, [9, 3]), null);
});

test("all rooms at once leaves out the spaces that already have one", () => {
  const first = { points: roomInWalls(house, 0.1, [1, 3])! };
  assert.equal(freeSpaces(house, 0.1, []).length, 3);
  assert.equal(freeSpaces(house, 0.1, [first]).length, 2);
});

test("an L-shaped space and walls crossing in an X", () => {
  const l = [
    w([0, 0], [6, 0]),
    w([6, 0], [6, 3]),
    w([6, 3], [3, 3]),
    w([3, 3], [3, 6]),
    w([3, 6], [0, 6]),
    w([0, 6], [0, 0]),
  ];
  const r = roomInWalls(l, 0.1, [1, 1])!;
  assert.equal(r.length, 6);
  const x = [
    w([0, 0], [4, 0]),
    w([4, 0], [4, 4]),
    w([4, 4], [0, 4]),
    w([0, 4], [0, 0]),
    w([2, -0.05], [2, 4.05], 0.1),
    w([-0.05, 2], [4.05, 2], 0.1),
  ];
  assert.equal(wallSpaces(x, 0.1).length, 4);
});

test("walls of two thicknesses in line make a step", () => {
  const pts = insetPolygon(
    [
      [0, 0],
      [2, 0],
      [4, 0],
      [4, 4],
      [0, 4],
    ],
    [0.1, 0.2, 0.1, 0.1, 0.1],
  );
  assert.equal(pts.length, 6);
});

test("a floor of rooms turns walls first: walls on their centre lines, doors kept in place, rooms at the inner faces", async () => {
  const { toWallsFirst, wallsFirst } = await import("./m3d-wallrooms.ts");
  const { generateWalls } = await import("./geometry/walls.ts");
  const room = (id: string, points: Vec2[]) => ({
    id,
    name: id,
    area_id: null,
    points,
    floor_material: "wood",
  });
  const floor = {
    id: "f",
    rooms: [
      room("a", [
        [0, 0],
        [4, 0],
        [4, 5],
        [0, 5],
      ]),
      room("b", [
        [4, 0],
        [8, 0],
        [8, 5],
        [4, 5],
      ]),
    ],
    openings: [
      {
        id: "d",
        room_id: "b",
        edge: 3,
        offset: 2,
        width: 0.9,
        type: "door",
        hinge: "left",
        swing: "in",
      },
      {
        id: "w",
        room_id: "a",
        edge: 0,
        offset: 1,
        width: 1.2,
        type: "window",
        hinge: "left",
        swing: "in",
      },
    ],
    walls: [],
  } as never as import("./model.ts").Floor;
  let n = 0;
  const made = toWallsFirst(floor, 0.3, 0.1, () => `w${n++}`);
  assert.ok(made >= 5);
  assert.ok(wallsFirst(floor));
  // the outer walls' centre lines meet at the corners, 15 cm out
  const xs = floor.walls!.flatMap((w) => [w.a[0], w.b[0]]);
  assert.equal(Math.min(...xs), -0.15);
  assert.equal(Math.max(...xs), 8.15);
  // rooms now end at the partition's faces
  assert.deepEqual(box(floor.rooms[0].points), [0, 0, 3.95, 5]);
  // the rooms make no walls, the free walls close up
  const walls = generateWalls(
    floor.rooms,
    { exterior: 0.3, interior: 0.1 },
    floor.walls!,
  ).walls;
  assert.ok(walls.every((w) => w.free));
  const door = floor.openings[0];
  assert.ok(door.wall);
  const win = floor.openings[1];
  assert.ok(win.wall);
  const ww = floor.walls!.find((w) => w.id === win.wall)!;
  const cx = ww.a[0] + Math.sign(ww.b[0] - ww.a[0]) * win.offset;
  assert.ok(Math.abs(cx - 1) < 0.01, `window at ${cx}`);
});

test("moving a wall drags the walls joined to it, and the rooms laid inside fit again", async () => {
  const { moveJoints, refitZones, roomInWalls } = await import("./m3d-wallrooms.ts");
  const walls = [
    { id: "1", ...w([0, 0], [6, 0]) },
    { id: "2", ...w([6, 0], [6, 4]) },
    { id: "3", ...w([6, 4], [0, 4]) },
    { id: "4", ...w([0, 4], [0, 0]) },
  ];
  const floor = { rooms: [{ id: "r", name: "r", area_id: null, points: roomInWalls(walls, 0.1, [3, 2])!, floor_material: "wood", m3d_zone: true }], walls } as never as import("./model.ts").Floor;
  const before = { a: walls[1].a, b: walls[1].b };
  walls[1].a = [7, 0];
  walls[1].b = [7, 4];
  moveJoints(walls as never, "2", before, walls[1]);
  assert.deepEqual(walls[0].b, [7, 0]);
  assert.deepEqual(walls[2].a, [7, 4]);
  refitZones(floor, 0.1);
  assert.deepEqual(box(floor.rooms[0].points), [0.1, 0.1, 6.9, 3.9]);
});
