import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const dangerous = /(?:from\s*|import\s*(?:\(\s*)?|require\s*\(\s*)["'](?:node:|fs(?:\/|["'])|server-only(?:["']|\/)|[^"']*(?:loader|server-only))/;

test("Fingerprint stays a plain shared component without server-only imports", () => {
  const fingerprint = readFileSync("components/Fingerprint.tsx", "utf8");
  const logic = readFileSync("content/component-logic.ts", "utf8");
  for (const source of [fingerprint, logic]) {
    assert.doesNotMatch(source, /["']use client["']/);
    assert.doesNotMatch(source, dangerous);
  }
  assert.match(fingerprint, /label:\s*string/);
});

test("server-only import detector catches side effects, named and dynamic imports", () => {
  for (const source of [
    'import "server-only";',
    'import { readFile } from "node:fs";',
    'import("fs/promises")',
    'require("fs")',
    'import { loadPage } from "@/content/loader";',
  ]) assert.match(source, dangerous);
});
