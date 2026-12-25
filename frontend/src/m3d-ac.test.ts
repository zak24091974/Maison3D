import { test } from "node:test";
import assert from "node:assert/strict";
import { acSpeed, acSwinging } from "./m3d-ac.ts";

test("vertical swing from the climate or an own entity", () => {
  assert.equal(acSwinging(null, "vertical"), true);
  assert.equal(acSwinging(null, "both"), true);
  assert.equal(acSwinging(null, "on"), true);
  assert.equal(acSwinging(null, "horizontal"), false);
  assert.equal(acSwinging(null, "off"), false);
  assert.equal(acSwinging(null, "position_1"), false);
  assert.equal(acSwinging(null, undefined), false);
  assert.equal(acSwinging("on", "off"), true);
  assert.equal(acSwinging("off", "vertical"), false);
});

test("fan speed as reach", () => {
  assert.equal(acSpeed("auto"), 1);
  assert.ok(acSpeed("low") < 1);
  assert.ok(acSpeed("turbo") > acSpeed("high"));
  assert.ok(acSpeed("100%") > acSpeed("20%"));
});
