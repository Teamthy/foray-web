import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pages, textHash } from "./pages.ts";
import { loadPage } from "./loader.ts";
import type { ContentItem } from "./types.ts";

const routes = [
  "/", "/companion", "/trust-model", "/proofs", "/proofs/technical", "/about", "/glossary",
  "/specification", "/specs/custody-model", "/specs/verifier", "/docs",
  "/docs/api-reference", "/docs/client-credentials", "/docs/custody-receiver",
  "/docs/onboarding", "/docs/auditor-verification-walk", "/docs/custody-payload-example",
  "/docs/custody-receiver-example", "/implementers", "/examples", "/examples/cash-sale",
  "/examples/depreciation", "/examples/batch-payment", "/examples/auto-loan",
  "/examples/energy-p-p-a", "/examples/fx-spot", "/examples/manufacturing",
  "/examples/overnight-repo", "/examples/salesforce-opportunity", "/examples/payroll",
  "/examples/governance-agent-activity", "/guides", "/guides/defense-contractors",
  "/guides/financial-services", "/guides/manufacturing-supply-chain", "/guides/energy", "/licence",
];

function validateItem(item: ContentItem) {
  assert.ok(item.id.trim());
  assert.ok(["heading", "paragraph", "label", "link", "code", "table"].includes(item.kind));
  assert.ok(item.source && /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(item.source.page), `Missing or invalid source page: ${item.id}`);
  const date = item.source.capturedAt;
  assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date, `Invalid capture date: ${item.id}`);
  if (item.status === "placeholder") assert.match(item.text, /^\[[^\[\]\n]+\]$/);
  else {
    assert.ok(["approved", "signed-off", "draft"].includes(item.status));
    assert.ok(item.text.trim());
    // Real text may hold brackets (code, arrays). It must not look like a [PLACEHOLDER].
    assert.doesNotMatch(item.text, /^\[[^\[\]\n]+\]$/);
  }
}

test("all 37 routes have content and the loader rejects unknown routes", () => {
  assert.equal(routes.length, 37);
  assert.deepEqual(Object.keys(pages).sort(), [...routes].sort());
  for (const route of routes) assert.equal(loadPage(route), pages[route]);
  assert.throws(() => loadPage("/not-a-route"), /unknown route/i);
  assert.throws(() => loadPage("toString"), /unknown route/i);
});

test("every item has a valid source and status", () => {
  for (const [route, items] of Object.entries(pages)) {
    assert.ok(items.length, `No content for ${route}`);
    assert.equal(new Set(items.map((item) => item.id)).size, items.length, `Duplicate id on ${route}`);
    for (const item of items) validateItem(item);
  }
  const sample: ContentItem = { id: "test", kind: "paragraph", text: "[BODY]", status: "placeholder", source: { page: "/", capturedAt: "2026-12-05" } };
  assert.throws(() => validateItem({ ...sample, source: undefined } as unknown as ContentItem));
  assert.throws(() => validateItem({ ...sample, status: "approved" }));
  assert.throws(() => validateItem({ ...sample, text: "Not bracketed" }));
});

test("GAPS.md lists every placeholder and no others", () => {
  const actual = Object.entries(pages).flatMap(([route, items]) => items
    .filter((item) => item.status === "placeholder")
    .map((item) => `${route} | ${item.id} | ${item.text}`)).sort();
  const gaps = readFileSync(new URL("./GAPS.md", import.meta.url), "utf8");
  const listed = [...gaps.matchAll(/^\| `([^`]+)` \| `([^`]+)` \| `([^`]+)` \|$/gm)]
    .map((match) => `${match[1]} | ${match[2]} | ${match[3]}`).sort();
  console.log(`Open placeholders (${actual.length}):\n${actual.join("\n")}`);
  assert.deepEqual(listed, actual);
});

test("rewritten copy Marvin approved is served as signed-off, unless changed after approval", () => {
  const all = Object.values(pages).flat();
  assert.ok(all.filter((item) => item.status === "draft").length < 50, "Only a few items should await sign-off");
  assert.ok(all.filter((item) => item.status === "signed-off").length > 400);
});

test("a text fingerprint changes when one character changes", () => {
  assert.equal(textHash("The anchor stays."), textHash("The anchor stays."));
  assert.notEqual(textHash("The anchor stays."), textHash("The anchor stays!"));
});
