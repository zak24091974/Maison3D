import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { gltfJson, kindOfName, scanParts, scanToPlan } from "./m3d-scan.ts";
import { freeSpaces } from "./m3d-wallrooms.ts";

test("parts are known by their names", () => {
  assert.equal(kindOfName("Wall0"), "wall");
  assert.equal(kindOfName("Storage_3_grp"), "storage");
  assert.equal(kindOfName("WasherDryer1"), "washerdryer");
  assert.equal(kindOfName("Mesh123"), "");
});

// a hand-made glTF: a 5 × 4 m room of four walls (two turned by a quaternion), a door, a window, a bed
const q90 = [0, Math.SQRT1_2, 0, Math.SQRT1_2];
const gltf = {
  scenes: [{ nodes: [0, 7] }],
  nodes: [
    { name: "Arch_grp", children: [1, 2, 3, 4, 5, 6] },
    { name: "Wall0", mesh: 0, translation: [2.5, 1.25, 0] },
    { name: "Wall1", mesh: 0, translation: [2.5, 1.25, 4] },
    { name: "Wall2", mesh: 1, translation: [0, 1.25, 2], rotation: q90 },
    { name: "Wall3", mesh: 1, translation: [5, 1.25, 2], rotation: q90 },
    { name: "Door0", mesh: 2, translation: [1.5, 1.025, 0] },
    { name: "Window0", mesh: 3, translation: [5, 1.5, 2.5], rotation: q90 },
    { name: "Bed0", mesh: 4, translation: [3.5, 0.25, 2.5] },
  ],
  meshes: [0, 1, 2, 3, 4].map((i) => ({
    primitives: [{ attributes: { POSITION: i } }],
  })),
  accessors: [
    [5, 2.5, 0.12],
    [4, 2.5, 0.12],
    [0.9, 2.05, 0.12],
    [1.2, 1.2, 0.12],
    [1.6, 0.5, 2.0],
  ].map((e) => ({ min: e.map((v) => -v / 2), max: e.map((v) => v / 2) })),
};

test("a scan becomes walls, a door and a window in them, a bed and a room", () => {
  let n = 0;
  const plan = scanToPlan(scanParts(gltf), [0, 0], (p) => `${p}${n++}`);
  assert.equal(plan.walls.length, 4);
  assert.equal(plan.height, 2.5);
  const door = plan.openings.find((o) => o.type === "door")!;
  const win = plan.openings.find((o) => o.type === "window")!;
  assert.ok(door && win);
  assert.equal(door.width, 0.9);
  assert.equal(win.sill, 0.9);
  const wallOfWin = plan.walls.find((w) => w.id === win.wall)!;
  assert.equal(Math.abs(wallOfWin.a[0] - wallOfWin.b[0]) < 0.01, true); // the side wall, along z
  const bed = plan.furniture[0];
  assert.equal(bed.type, "bed");
  assert.equal(bed.w, 1.6);
  assert.equal(bed.d, 2);
  // centred on the point asked for, and the walls close one room
  assert.equal(Math.min(...plan.walls.flatMap((w) => [w.a[0], w.b[0]])), -2.5);
  assert.equal(freeSpaces(plan.walls, 0.1, []).length, 1);
});

test("the GLB container is read", () => {
  const f = "/tmp/scan/scan.glb";
  if (!existsSync(f)) return;
  const buf = readFileSync(f);
  const parts = scanParts(
    gltfJson(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength)),
  );
  assert.ok(parts.filter((p) => p.kind === "wall").length === 4);
});
