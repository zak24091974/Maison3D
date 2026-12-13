import { test } from "node:test";
import assert from "node:assert/strict";
import { batterySensorOf, batteryTone, detectorsOf, doorbellsOf, ringing, trailFrom, TONE_LOW, TONE_WARN } from "./m3d-cameras.ts";
import type { HomeAssistant } from "./types.ts";

const st = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) => ({ entity_id, state, attributes });
function hassOf(states: ReturnType<typeof st>[], device: Record<string, string>): HomeAssistant {
  return {
    states: Object.fromEntries(states.map((s) => [s.entity_id, s])),
    entities: Object.fromEntries(Object.entries(device).map(([id, dev]) => [id, { entity_id: id, device_id: dev }])),
  } as unknown as HomeAssistant;
}

const eufy = hassOf(
  [
    st("camera.entree", "idle"),
    st("sensor.entree_battery", "17", { device_class: "battery" }),
    st("binary_sensor.entree_motion_detected", "on", { device_class: "motion" }),
    st("binary_sensor.entree_person_detected", "off"),
    st("binary_sensor.entree_ringing", "off"),
    st("switch.entree_enabled", "on"),
  ],
  { "camera.entree": "d1", "sensor.entree_battery": "d1", "binary_sensor.entree_motion_detected": "d1", "binary_sensor.entree_person_detected": "d1", "binary_sensor.entree_ringing": "d1", "switch.entree_enabled": "d1" },
);

test("an Eufy camera's battery and detectors are found on its device", () => {
  assert.equal(batterySensorOf(eufy, { entity_id: "camera.entree" }), "sensor.entree_battery");
  const kinds = detectorsOf(eufy, { entity_id: "camera.entree" }).map((d) => d.kind).sort();
  assert.deepEqual(kinds, ["motion", "person", "ring"]);
  assert.deepEqual(doorbellsOf(eufy, [{ p: { entity_id: "camera.entree", x: 0, z: 0, y: null } }]).map((d) => d.id), ["binary_sensor.entree_ringing"]);
});

test("set by hand wins, 'none' leaves it out", () => {
  assert.equal(batterySensorOf(eufy, { entity_id: "camera.entree", m3d_battery: "none" }), null);
  assert.deepEqual(detectorsOf(eufy, { entity_id: "camera.entree", m3d_detectors: ["binary_sensor.entree_person_detected"] }).map((d) => d.kind), ["person"]);
});

test("battery colours by thresholds", () => {
  assert.equal(batteryTone(17), TONE_LOW);
  assert.equal(batteryTone(35), TONE_WARN);
  assert.equal(batteryTone(80), null);
  assert.equal(batteryTone(35, 10, 30), null);
});

test("ringing and the trail", () => {
  assert.ok(ringing({ entity_id: "event.door", state: new Date(1000).toISOString(), attributes: {} }, 5000));
  assert.ok(!ringing({ entity_id: "event.door", state: new Date(1000).toISOString(), attributes: {} }, 60_000));
  const spots = new Map([["binary_sensor.a", { x: 1, z: 2, floorId: "f" }]]);
  const t = trailFrom({ "binary_sensor.a": [{ s: "off", lu: 1 }, { s: "on", lu: 2 }, { s: "on", lu: 3 }, { s: "off", lu: 4 }, { s: "on", lu: 5 }] }, spots);
  assert.deepEqual(t.map((p) => p.at), [2000, 5000]);
});
