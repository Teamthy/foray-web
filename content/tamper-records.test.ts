import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { tamperRecords } from "./tamper-records.ts";

const sha = (text: string) => createHash("sha256").update(Buffer.from(text, "utf8")).digest("hex");

test("each demo record hashes to its published SHA-256", () => {
  assert.equal(tamperRecords.length, 2);
  for (const record of tamperRecords) assert.equal(sha(record.text), record.hash, record.id);
});

test("the published fingerprints are the ones on the original Proofs page", () => {
  assert.deepEqual(tamperRecords.map((r) => r.hash), [
    "5b106984710c31538beadea650d4f3091b2629e59a34189751bdcda15b316630",
    "99c283898b7e3938209891149302e036b4de280aa89597e43d2acc46ad433b78",
  ]);
});

test("changing one character changes the fingerprint", () => {
  for (const record of tamperRecords) assert.notEqual(sha(record.text.replace("2026", "2025")), record.hash);
});

test("each record has a Kaspa transaction id", () => {
  for (const record of tamperRecords) assert.match(record.tx, /^[0-9a-f]{64}$/);
});
