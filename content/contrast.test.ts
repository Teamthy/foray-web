import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

test("contrast check covers text over the 40 percent rule in both themes", () => {
  const output = execFileSync(process.execPath, ["scripts/check-contrast.mjs"], { encoding: "utf8" });
  assert.match(output, /ok\s+light text on rule-strong over bg: 7\.37 \(min 4\.5\)/);
  assert.match(output, /ok\s+dark text on rule-strong over bg: 5\.74 \(min 4\.5\)/);
});

test("contrast check rejects a changed rule formula and low-contrast text", async () => {
  const { mkdtempSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, rmSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const { spawnSync } = await import("node:child_process");
  const root = mkdtempSync(join(tmpdir(), "foray-contrast-"));
  try {
    mkdirSync(join(root, "scripts")); mkdirSync(join(root, "app"));
    copyFileSync("scripts/check-contrast.mjs", join(root, "scripts", "check-contrast.mjs"));
    const tokens = readFileSync("app/tokens.css", "utf8");
    const run = (css: string) => {
      writeFileSync(join(root, "app", "tokens.css"), css);
      return spawnSync(process.execPath, [join(root, "scripts", "check-contrast.mjs")], { encoding: "utf8" });
    };
    const badRule = run(tokens.replace("var(--signal) 40%, transparent", "var(--signal) 50%, transparent"));
    assert.notEqual(badRule.status, 0);
    assert.match(badRule.stderr, /rule-strong must be the 40% signal/);
    const background = tokens.match(/--bg:\s*([^;]+);/)?.[1];
    assert.ok(background);
    const badText = run(tokens.replace(/--text:\s*[^;]+;/, `--text: ${background};`));
    assert.notEqual(badText.status, 0);
    assert.match(badText.stdout, /FAIL light text on rule-strong over bg/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
