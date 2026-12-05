import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

test("source text is intact and approved items quote it", () => {
  const run = spawnSync(process.execPath, ["scripts/check-source.mjs"], { encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr + run.stdout);
});
