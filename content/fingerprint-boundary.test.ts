import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("Fingerprint stays a plain shared component without server-only imports", () => {
  const fingerprint = readFileSync("components/Fingerprint.tsx", "utf8");
  const logic = readFileSync("content/component-logic.ts", "utf8");
  for (const source of [fingerprint, logic]) {
    assert.doesNotMatch(source, /["']use client["']/);
    assert.doesNotMatch(source, /(?:from\s*|import\s*\()["'](?:node:|fs(?:\/|["'])|server-only|.*(?:loader|server-only))/);
    assert.doesNotMatch(source, /\brequire\s*\(\s*["'](?:node:|fs|server-only)/);
  }
  assert.match(fingerprint, /label:\s*string/);
});
