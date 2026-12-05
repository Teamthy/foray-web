import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { routes } from "./nav.ts";

const root = new URL("..", import.meta.url).pathname;

function* walk(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

test("the temporary stub wrapper is gone and nothing imports it", () => {
  assert.equal(existsSync(join(root, "components/StubPage.tsx")), false);
  for (const dir of ["app", "components", "content"]) {
    for (const file of walk(join(root, dir))) {
      if (!/\.(tsx?|css)$/.test(file) || file.endsWith(".test.ts")) continue;
      assert.doesNotMatch(readFileSync(file, "utf8"), /StubPage/, file);
    }
  }
});

test("every template named in the route table has a layout in RoutePage", () => {
  const source = readFileSync(join(root, "components/RoutePage.tsx"), "utf8");
  for (const template of new Set(Object.values(routes).map((route) => route.template))) {
    assert.ok(source.includes(`case "${template}"`), template);
  }
});
