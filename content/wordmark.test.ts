import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

test("wordmark uses its own static font and keeps the decorative outline", () => {
  const component = readFileSync("components/FooterWordmark.tsx", "utf8");
  const css = readFileSync("app/components.css", "utf8");
  const tokens = readFileSync("app/tokens.css", "utf8");
  assert.ok(existsSync("app/fonts/wordmark-semibold.ttf"));
  assert.ok(existsSync("app/fonts/wordmark-license.txt"));
  assert.match(component, /next\/font\/local/);
  assert.match(component, /wordmark-semibold\.ttf/);
  assert.match(component, /aria-hidden="true"/);
  assert.match(tokens, /--font-wordmark:\s*var\(--font-loaded-wordmark/);
  assert.match(css, /\.ui-footer-wordmark\s*\{[^}]*font-family:\s*var\(--font-wordmark\)[^}]*-webkit-text-fill-color:\s*transparent[^}]*-webkit-text-stroke:\s*var\(--ui-line\)\s+var\(--line\)/);
  assert.match(css, /\.ui-footer-wordmark\s*\{[^}]*font-size:\s*var\(--wordmark-phone\)/);
});

test("wordmark phone size and light and dark line tokens are present", () => {
  const css = readFileSync("app/components.css", "utf8");
  const tokens = readFileSync("app/tokens.css", "utf8");
  assert.match(css, /@media \(max-width: 47\.999rem\)\s*\{[\s\S]*?\.ui-footer-wordmark\s*\{\s*font-size:\s*var\(--wordmark-phone\)/);
  assert.match(tokens, /--wordmark-phone:\s*30vw\s*;/);
  assert.match(tokens, /--ui-line:\s*1px\s*;/);
  assert.match(tokens, /--line:\s*#[\da-f]{6}\s*;/i);
  assert.match(tokens, /:root\[data-theme="dark"\]\s*\{[\s\S]*?--line:\s*#[\da-f]{6}\s*;/i);
});
