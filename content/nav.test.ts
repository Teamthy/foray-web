import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { pages } from "./pages.ts";
import { navigation, routes, tryIt } from "./nav.ts";

test("navigation describes every planned route and every link resolves to an app page", () => {
  assert.deepEqual(Object.keys(routes).sort(), Object.keys(pages).sort());
  for (const group of navigation) {
    assert.ok(group.items.length);
    for (const item of group.items) {
      assert.ok(Object.hasOwn(routes, item.path), item.path);
      assert.ok(existsSync(new URL(`../app${item.path === "/" ? "" : item.path}/page.tsx`, import.meta.url)), item.path);
    }
  }
  assert.equal(tryIt.source.page, "/");
  assert.equal(tryIt.source.capturedAt, "2026-12-05");
});

test("every stub is listed as not built and has an intended template", () => {
  const gap = readFileSync(new URL("./GAPS.md", import.meta.url), "utf8");
  for (const [path, item] of Object.entries(routes)) {
    assert.ok(["home", "article", "reference", "example", "index", "legal"].includes(item.template));
    const built = pages[path].every((item) => item.status === "approved" || item.id === "information-address");
    if (path !== "/" && !built) {
      assert.ok(gap.includes("| `" + path + "` | page not built |"), path);
    }
  }
});


test("every route page uses its template and opts out of indexing until built", () => {
  for (const path of Object.keys(routes)) {
    if (path === "/") continue;
    const built = pages[path].every((item) => item.status === "approved");
    const source = readFileSync(new URL(`../app${path}/page.tsx`, import.meta.url), "utf8");
    if (built) assert.doesNotMatch(source, /robots/);
    else assert.match(source, /robots:\s*\{\s*index:\s*false/);
    assert.ok(source.includes(`<RoutePage route="${path}" />`), path);
    assert.doesNotMatch(source, /StubPage/);
  }
});

test("the lead's menu placement and template assignments are retained", () => {
  const docs = navigation.find((group) => group.label === "Docs");
  assert.deepEqual(docs?.items.slice(0, 2).map((item) => item.path), ["/docs", "/implementers"]);
  for (const path of ["/docs/client-credentials", "/docs/custody-receiver", "/docs/custody-payload-example", "/docs/custody-receiver-example"]) {
    assert.equal(routes[path].template, "reference", path);
  }
});
