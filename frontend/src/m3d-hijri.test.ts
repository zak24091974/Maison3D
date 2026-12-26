import { test } from "node:test";
import assert from "node:assert/strict";
import { feastCountdowns, formatHijri, hijriOf, tabularHijri } from "./m3d-hijri.ts";

test("Hijri dates (Umm al-Qura)", () => {
  assert.deepEqual(hijriOf(new Date(Date.UTC(2026, 1, 18, 12)), "UTC"), { y: 1447, m: 9, d: 1 });
  assert.deepEqual(hijriOf(new Date(Date.UTC(2026, 4, 27, 12)), "UTC"), { y: 1447, m: 12, d: 10 });
  const t = tabularHijri(new Date(Date.UTC(2026, 1, 18, 12)));
  assert.equal(t.y, 1447);
  assert.equal(t.m === 9 ? t.d <= 2 : t.m === 8 && t.d >= 29, true);
});

test("Hijri text", () => {
  const d = new Date(Date.UTC(2026, 1, 18, 12));
  assert.equal(formatHijri(d, "fr", "short", "UTC"), "1 Ram. 1447 H");
  assert.match(formatHijri(d, "fr", "long", "UTC"), /^mercredi 1 Ramadan 1447 de l'hégire$/);
});

test("countdowns", () => {
  const c = feastCountdowns(["eid_fitr", "ramadan"], new Date(Date.UTC(2026, 1, 10, 9)), "UTC");
  assert.equal(c[0].key, "ramadan");
  assert.equal(c[0].days, 8);
  assert.equal(c[1].days, 38);
  const during = feastCountdowns(["ramadan"], new Date(Date.UTC(2026, 1, 20, 9)), "UTC");
  assert.equal(during[0].ramadanDay, 3);
});
