import test from "node:test";
import assert from "node:assert/strict";
import { nextDetail } from "./stage.ts";

test("detail only drops on slow devices, one step at a time, and stops at the lowest", () => {
  assert.equal(nextDetail(0, 16.7), 0);
  assert.equal(nextDetail(0, 40), 1);
  assert.equal(nextDetail(2, 90), 2);
});
