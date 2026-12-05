import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { productPanel } from "./product-panel.ts";

test("product panel example values stay bracketed and tracked until sourced", () => {
  const placeholders = [productPanel.explanation, ...productPanel.systems.map((system) => system.value), ...productPanel.entries.flat()];
  assert.equal(productPanel.entries.length, 3);
  const gaps = readFileSync("content/GAPS.md", "utf8");
  const section = gaps.split("## Product panel samples\n")[1]?.split("\n## ")[0] ?? "";
  const listed = [...section.matchAll(/^- `([^`]+)`$/gm)].map((match) => match[1]);
  assert.deepEqual(listed.sort(), [...placeholders].sort());
  for (const value of placeholders) {
    assert.match(value, /^\[[^\[\]]+\]$/);
    assert.ok(gaps.includes('`' + value + '`'), `Missing product panel gap ${value}`);
  }
});
