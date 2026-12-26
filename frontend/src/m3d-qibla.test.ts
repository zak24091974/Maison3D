import { test } from "node:test";
import assert from "node:assert/strict";
import { homeQibla, qiblaBearing } from "./m3d-qibla.ts";

test("qibla bearings", () => {
  // Paris ≈ 119°, London ≈ 119°, New York ≈ 58°, Jakarta ≈ 295°
  assert.ok(Math.abs(qiblaBearing(48.8566, 2.3522) - 119.2) < 1);
  assert.ok(Math.abs(qiblaBearing(40.7128, -74.006) - 58.5) < 1);
  assert.ok(Math.abs(qiblaBearing(-6.2, 106.85) - 295.1) < 1);
  assert.equal(homeQibla({ config: {} }), null);
});
