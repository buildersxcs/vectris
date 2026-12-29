import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { articles, materials, projects, sectors, solutions } from "./content.ts";

test("every photo named in the content exists", () => {
  for (const { photo } of [...projects, ...articles, ...materials, ...sectors]) assert.ok(existsSync(`public/photos/${photo}.jpg`), photo);
});

test("every dot picture named in the content exists", () => {
  for (const name of [...solutions.map((s) => s.art), ...materials.map((m) => m.photo)]) assert.ok(existsSync(`public/dots/${name}.png`), name);
});
