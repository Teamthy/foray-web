import { test } from "node:test";
import assert from "node:assert/strict";
import { createRecordChecker } from "./record-check.ts";

test("record checker hashes the original once and detects a changed sample", async () => {
  const calls: string[] = [];
  const checker = createRecordChecker("sample", async (value) => { calls.push(value); return `hash:${value}`; });
  assert.deepEqual(await checker.check("sample"), { stored: "hash:sample", recomputed: "hash:sample", matches: true });
  assert.deepEqual(await checker.check("Sample"), { stored: "hash:sample", recomputed: "hash:Sample", matches: false });
  assert.deepEqual(await checker.check("sample"), { stored: "hash:sample", recomputed: "hash:sample", matches: true });
  assert.deepEqual(calls, ["sample", "Sample"]);
});

test("record checker propagates hashing failures without fabricating a result", async () => {
  const checker = createRecordChecker("sample", async () => { throw new Error("hash unavailable"); });
  await assert.rejects(checker.check("sample"), /hash unavailable/);
});

test("concurrent checks share the original hash", async () => {
  const calls: string[] = [];
  const checker = createRecordChecker("sample", async (value) => { calls.push(value); return `hash:${value}`; });
  const results = await Promise.all([checker.check("sample"), checker.check("edited")]);
  assert.equal(results[0].matches, true);
  assert.equal(results[1].matches, false);
  assert.equal(calls.filter((text) => text === "sample").length, 1);
});

test("sample digest is formatted as the real SHA-256 result", async () => {
  const { createHash, webcrypto } = await import("node:crypto");
  const { sha256Text } = await import("./record-check.ts");
  const text = "Sample record";
  const actual = await sha256Text(text, (data) => webcrypto.subtle.digest("SHA-256", new Uint8Array(data)));
  assert.equal(actual, createHash("sha256").update(text, "utf8").digest("hex"));
});
