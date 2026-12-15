import { test } from "node:test";
import assert from "node:assert/strict";
import {
  changeAt,
  entitiesOfBuilding,
  fromRecorder,
  hassAt,
  marksOf,
  markOf,
  nextMark,
  SENSOR_STEP,
  type TTHistory,
} from "./m3d-timetravel.ts";
import type { HomeAssistant } from "./types.ts";

const st = (
  id: string,
  state: string,
  attributes: Record<string, unknown> = {},
) => ({ entity_id: id, state, attributes });

test("entities of the plan: every known id anywhere in it, plus the sun", () => {
  const hass = {
    states: {
      "light.a": st("light.a", "on"),
      "cover.b": st("cover.b", "open"),
      "sun.sun": st("sun.sun", "above_horizon"),
    },
  };
  const b = {
    floors: [
      {
        placements: [{ entity_id: "light.a" }],
        openings: [{ cover: "cover.b", contact: "binary_sensor.gone" }],
      },
    ],
    settings: {},
  };
  assert.deepEqual(entitiesOfBuilding(b as never, hass), [
    "cover.b",
    "light.a",
    "sun.sun",
  ]);
});

test("recorder rows: repeated states dropped, measured values thinned", () => {
  const rows = [
    { s: "off", lu: 1000 },
    { s: "off", lu: 1001 },
    { s: "on", lu: 1002 },
  ];
  assert.deepEqual(
    fromRecorder(rows, false).map((c) => c.state),
    ["off", "on"],
  );
  const s = SENSOR_STEP / 1000;
  const many = [0, 1, 2, 3, s + 1, s + 2, 3 * s].map((t, i) => ({
    s: String(i),
    lu: t,
  }));
  const thin = fromRecorder(many, true);
  assert.ok(thin.length < many.length);
  assert.equal(thin[thin.length - 1].state, "6");
});

test("state at a moment: binary search, before the first is the first", () => {
  const list = [
    { t: 10, state: "a" },
    { t: 20, state: "b" },
    { t: 30, state: "c" },
  ];
  assert.equal(changeAt(list, 5)?.state, "a");
  assert.equal(changeAt(list, 20)?.state, "b");
  assert.equal(changeAt(list, 29)?.state, "b");
  assert.equal(changeAt(list, 99)?.state, "c");
  assert.equal(changeAt([], 1), null);
});

test("hass at a moment: past states, live attributes kept, services do nothing", async () => {
  let called = false;
  const live = {
    language: "fr",
    states: {
      "light.a": st("light.a", "on", { brightness: 200 }),
      "switch.x": st("switch.x", "on"),
    },
    callService: async () => {
      called = true;
    },
  } as unknown as HomeAssistant;
  const hist: TTHistory = new Map([["light.a", [{ t: 1000, state: "off" }]]]);
  const h = hassAt(live, hist, 2000);
  assert.equal(h.states["light.a"].state, "off");
  assert.equal(h.states["light.a"].attributes.brightness, 200);
  assert.equal(h.states["switch.x"].state, "on");
  await h.callService("light", "turn_on");
  assert.equal(called, false);
});

test("marks: openings, motion, lights; next and previous", () => {
  assert.equal(
    markOf("binary_sensor.porte_entree", "off", "on", { device_class: "door" }),
    "open",
  );
  assert.equal(
    markOf("binary_sensor.salon_motion", "off", "on", {
      device_class: "motion",
    }),
    "motion",
  );
  assert.equal(markOf("light.a", "off", "on"), "light");
  assert.equal(markOf("light.a", "on", "off"), null);
  const hist: TTHistory = new Map([
    [
      "light.a",
      [
        { t: 0, state: "off" },
        { t: 5000, state: "on" },
        { t: 9000, state: "off" },
        { t: 20000, state: "on" },
      ],
    ],
  ]);
  const marks = marksOf(hist, 0, 30000);
  assert.deepEqual(
    marks.map((m) => m.t),
    [5000, 20000],
  );
  assert.equal(nextMark(marks, 6000, 1)?.t, 20000);
  assert.equal(nextMark(marks, 6000, -1)?.t, 5000);
});

test("hass at two moments: an unchanged past state is the same object", () => {
  const live = {
    language: "fr",
    states: { "light.a": st("light.a", "on") },
    callService: async () => undefined,
  } as unknown as HomeAssistant;
  const hist: TTHistory = new Map([
    [
      "light.a",
      [
        { t: 1000, state: "off" },
        { t: 5000, state: "on" },
      ],
    ],
  ]);
  assert.equal(
    hassAt(live, hist, 2000).states["light.a"],
    hassAt(live, hist, 3000).states["light.a"],
  );
  assert.notEqual(
    hassAt(live, hist, 2000).states["light.a"],
    hassAt(live, hist, 6000).states["light.a"],
  );
});

test("what a camera saw is marked by its kind", async () => {
  const { markOf } = await import("./m3d-timetravel.ts");
  assert.equal(markOf("binary_sensor.entree_vehicule_detecte", "off", "on", { device_class: "motion" }), "vehicle");
  assert.equal(markOf("binary_sensor.entree_personne", "off", "on", { device_class: "motion" }), "person");
  assert.equal(markOf("binary_sensor.sonnette_ring", "off", "on", {}), "ring");
  assert.equal(markOf("binary_sensor.salon_motion", "off", "on", { device_class: "motion" }), "motion");
});
