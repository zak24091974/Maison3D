import { test } from "node:test";
import assert from "node:assert/strict";
import { layFloor } from "./m3d-floor-tiles.ts";
import { FLOOR_PRESETS } from "../m3d-floors.ts";
import { M3D_FLOOR_PATTERNS, type M3dFloor, type Vec2 } from "../model.ts";

const area = (p: Vec2[]) => {
  let a = 0;
  for (let i = 0; i < p.length; i++) {
    const q = p[(i + 1) % p.length];
    a += p[i][0] * q[1] - q[0] * p[i][1];
  }
  return Math.abs(a / 2);
};
// an L-shaped room of 4 × 3 minus 1.5 × 1.2: 9.84 m²
const L: Vec2[] = [
  [0, 0],
  [4, 0],
  [4, 1.8],
  [2.5, 1.8],
  [2.5, 3],
  [0, 3],
];

for (const pattern of M3D_FLOOR_PATTERNS) {
  test(`${pattern}: the pieces cover the room once, no gaps, no overlaps (without joints)`, () => {
    const f: M3dFloor = {
      pattern,
      tile_w: 0.2,
      tile_l: pattern === "straight" || pattern === "diagonal" ? 0.2 : 0.8,
      joint: 0,
      vary: 0,
    };
    const tiles = layFloor(L, f);
    const sum = tiles.reduce((a, t) => a + area(t.pts), 0);
    assert.ok(
      Math.abs(sum - area(L)) < 0.02,
      `${pattern}: ${sum.toFixed(3)} vs ${area(L)}`,
    );
    for (const t of tiles) assert.equal(t.pts.length, t.uv.length);
  });
}

test("joints leave gaps; brightness varies a little from piece to piece", () => {
  const tiles = layFloor(L, FLOOR_PRESETS.tile60);
  const sum = tiles.reduce((a, t) => a + area(t.pts), 0);
  assert.ok(sum < area(L) && sum > area(L) * 0.97);
  const shades = new Set(tiles.map((t) => t.shade.toFixed(3)));
  assert.ok(shades.size > 3);
  assert.ok(tiles.every((t) => t.shade > 0.9 && t.shade < 1.1));
});

test("presets lay in a room", () => {
  for (const [name, f] of Object.entries(FLOOR_PRESETS))
    assert.ok(layFloor(L, f).length > 5, name);
});

test("every piece has the same winding (else half of them face down and vanish)", () => {
  const signed = (p: Vec2[]) => {
    let a = 0;
    for (let i = 0; i < p.length; i++) {
      const q = p[(i + 1) % p.length];
      a += p[i][0] * q[1] - q[0] * p[i][1];
    }
    return a;
  };
  for (const pattern of M3D_FLOOR_PATTERNS)
    for (const t of layFloor(L, {
      pattern,
      tile_w: 0.2,
      tile_l: 0.8,
      joint: 0.002,
    }))
      assert.ok(signed(t.pts) > 0, pattern);
});
