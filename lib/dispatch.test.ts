import test from "node:test";
import assert from "node:assert/strict";
import { SITE, moments, simulate, totals, type Weather } from "./dispatch.ts";

for (const weather of ["clear", "cloudy", "storm"] as Weather[])
  for (const demand of [0.6, 1, 1.6])
    test(`${weather} day at ${demand}x demand balances`, () => {
      const t = totals(simulate(weather, demand));
      assert.ok(Math.abs(t.solar + t.battery + t.backup - t.load) < 1e-6, "sources do not add up to demand");
      for (const s of simulate(weather, demand)) {
        assert.ok(Math.abs(s.solar + s.battery + s.backup - s.load - s.spilled) < 1e-6, `unbalanced at ${s.hour}`);
        assert.ok(s.soc >= SITE.reserve - 1e-9 && s.soc <= 1 + 1e-9, `battery out of range at ${s.hour}`);
        assert.ok(Math.abs(s.battery) <= SITE.batteryKw + 1e-9);
      }
    });

test("a clear normal day needs no backup, a storm does", () => {
  const backup = (w: Weather) => simulate(w, 1).reduce((sum, s) => sum + s.backup, 0);
  assert.equal(Math.round(backup("clear")), 0);
  assert.ok(backup("storm") > 0);
});

test("each half hour's sources add up to what the town uses, and night is never named as sun", () => {
  for (const weather of ["clear", "storm"] as Weather[])
    moments(simulate(weather, 1)).forEach((h, i) => {
      assert.ok(Math.abs(h.solar + h.battery + h.backup - h.load) < 0.01, `${weather} ${i}`);
      if (i < 12 || i > 36) assert.notEqual(h.main, "solar");
    });
});
