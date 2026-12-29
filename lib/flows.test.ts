import test from "node:test";
import assert from "node:assert/strict";
import { flows } from "./flows.ts";

test("every line stays inside its frame", () => {
  for (const [name, f] of Object.entries(flows))
    for (let s = 0; s < 40; s += 1.7) for (let u = 0; u <= 1; u += 0.05) for (let t = 0; t <= 1; t += 0.02) {
      const y = f(u, t, s);
      assert.ok(y >= -0.001 && y <= 1.001, `${name} leaves the frame at ${u}, ${t}: ${y}`);
    }
});
