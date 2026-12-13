import { test } from "node:test";
import assert from "node:assert/strict";
import { parseTime, prayerTimes, untilText } from "./prayers.ts";
import type { HomeAssistant } from "./types.ts";

const st = (entity_id: string, state: string, name = "") => ({ entity_id, state, attributes: name ? { friendly_name: name } : {}, last_changed: "", last_updated: "" });

function hassOf(...states: ReturnType<typeof st>[]): HomeAssistant {
  return { states: Object.fromEntries(states.map((s) => [s.entity_id, s])) } as unknown as HomeAssistant;
}

const day = new Date(2026, 11, 13, 14, 0, 0).getTime();

test("times of day and timestamps are read", () => {
  assert.equal(new Date(parseTime("06:41", day)!).getHours(), 6);
  assert.equal(parseTime("unknown", day), null);
  assert.ok(parseTime("2026-12-13T05:41:00+00:00", day));
});

test("the next prayer comes first, passed ones move to tomorrow, other sensors are left out", () => {
  const hass = hassOf(
    st("sensor.fajr_adhan", "06:41"),
    st("sensor.dhuhr_adhan", "12:52"),
    st("sensor.asr_adhan", "15:00"),
    st("sensor.maghrib_adhan", "17:01"),
    st("sensor.isha_adhan", "18:39"),
    st("sensor.next_salat_time", "15:00"),
    st("sensor.jumua", "13:00"),
    st("sensor.asr_iqama", "15:15"),
    st("sensor.living_temperature", "21.5"),
  );
  const p = prayerTimes(hass, null, day);
  assert.deepEqual(
    p.map((x) => x.key),
    ["asr", "maghrib", "isha", "fajr", "dhuhr"],
  );
  assert.equal(new Date(p[0].iqama!).getMinutes(), 15);
  assert.ok(p[3].at > day);
});

test("a list of sensors is used as given", () => {
  const hass = hassOf(st("sensor.a", "05:00", "Fajr"), st("sensor.b", "20:00", "Icha"), st("sensor.fajr_other", "04:00"));
  assert.deepEqual(
    prayerTimes(hass, ["sensor.a", "sensor.b"], day).map((x) => x.key),
    ["isha", "fajr"],
  );
});

test("how long until", () => {
  assert.equal(untilText(65 * 60_000), "1 h 05");
  assert.equal(untilText(12 * 60_000), "12 min");
});
