import { test } from "node:test";
import assert from "node:assert/strict";
import { moonPassage, moonPhaseKey, moonState } from "./m3d-moon.ts";

test("phases on known dates", () => {
  const full = moonState(Date.UTC(2024, 3, 23, 23, 49), 48.85, 2.35);
  assert.ok(full.fraction > 0.98, String(full.fraction));
  assert.ok(Math.abs(full.phase - 0.5) < 0.03);
  const nw = moonState(Date.UTC(2024, 3, 8, 18, 21), 48.85, 2.35);
  assert.ok(nw.fraction < 0.02);
  const fq = moonState(Date.UTC(2024, 3, 15, 19, 13), 48.85, 2.35);
  assert.ok(Math.abs(fq.phase - 0.25) < 0.03 && Math.abs(fq.fraction - 0.5) < 0.05);
  assert.equal(moonPhaseKey(0.5), "m3d_moon_full");
  assert.equal(moonPhaseKey(0.97), "m3d_moon_new");
  assert.equal(moonPhaseKey(0.36), "m3d_moon_waxing_gibbous");
});

test("a passage runs from rise to set through now", () => {
  // the full moon of 23 April 2024 stood high over Paris around 1 am local time
  const t = Date.UTC(2024, 3, 23, 23, 30);
  const p = moonPassage(t, 48.85, 2.35)!;
  assert.ok(p && p.rise && p.set);
  assert.ok(p.rise.t < t && p.set.t > t);
  assert.ok(Math.abs(p.rise.elevation) < 1 && Math.abs(p.set.elevation) < 1);
  // the full moon rises in the east-south-east and sets in the west-south-west
  assert.ok(p.rise.azimuth > 90 && p.rise.azimuth < 150, String(p.rise.azimuth));
  assert.ok(p.set.azimuth > 210 && p.set.azimuth < 270, String(p.set.azimuth));
  // at new moon in the evening it is down
  assert.equal(moonPassage(Date.UTC(2024, 3, 8, 22, 0), 48.85, 2.35), null);
});
