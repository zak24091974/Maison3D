import { test } from "node:test";
import assert from "node:assert/strict";
import { airGeometry, airMode, strandPoint, type AirSpec } from "./m3d-airflow.ts";

const spec = (mode: AirSpec["mode"]): AirSpec => ({ at: [0, 2, 0], fwd: [0, 1], side: [1, 0], half: 0.35, color: [1, 0.3, 0.1], level: 1, mode });

test("air modes from the climate state", () => {
  assert.equal(airMode("heat"), "heat");
  assert.equal(airMode("cool"), "cool");
  assert.equal(airMode("fan_only"), "fan");
  assert.equal(airMode("heat_cool"), "auto");
});

test("cold air sinks lower than warm air, which rises again at the end", () => {
  const cold = strandPoint(spec("cool"), 0, 1)[1];
  const warm = strandPoint(spec("heat"), 0, 1)[1];
  assert.ok(cold < warm);
  assert.ok(strandPoint(spec("heat"), 0, 1)[1] > strandPoint(spec("heat"), 0, 0.6)[1]);
});

test("streaks leave the outlet forward", () => {
  const g = airGeometry([spec("cool")]);
  assert.ok(g.pos.length > 0 && g.pos.length / 3 === g.u.length);
  let maxZ = 0;
  for (let i = 2; i < g.pos.length; i += 3) maxZ = Math.max(maxZ, g.pos[i]);
  assert.ok(maxZ > 1);
});
