import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("code action is anchored to its block and contents links leave room for focus", () => {
  const css = readFileSync("app/components.css", "utf8");
  assert.match(css, /\.ui-code-block\s*\{[^}]*position:\s*relative/);
  assert.match(css, /\.ui-code-inner\s+\.copy-control\s*\{[^}]*position:\s*absolute[^}]*top:\s*var\(--space-2\)[^}]*right:\s*var\(--space-2\)/);
  assert.match(css, /\.ui-toc\s+ul\s*\{[^}]*gap:\s*var\(--space-2\)/);
});
