// Contrast check for the colour tokens in app/tokens.css (design spec 3.2).
// Fails if any pair drops below its minimum, or if the system-dark block
// differs from the data-theme dark block.
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../app/tokens.css", import.meta.url), "utf8");

function block(startPattern) {
  const m = startPattern.exec(css);
  if (!m) return null;
  let i = css.indexOf("{", m.index) + 1;
  let depth = 1;
  const from = i;
  while (depth > 0 && i < css.length) {
    if (css[i] === "{") depth++;
    if (css[i] === "}") depth--;
    i++;
  }
  return css.slice(from, i - 1);
}

function colours(body) {
  const out = {};
  for (const m of body.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    out[m[1]] = m[2].toLowerCase();
  }
  return out;
}

const light = colours(block(/^:root\s*\{/m) ?? "");
const dark = colours(block(/:root\[data-theme="dark"\]\s*\{/) ?? "");
const media = colours(block(/:root:not\(\[data-theme\]\)\s*\{/) ?? "");

const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function lum(hex) {
  const n = parseInt(hex.slice(1), 16);
  return (
    0.2126 * lin(((n >> 16) & 255) / 255) +
    0.7152 * lin(((n >> 8) & 255) / 255) +
    0.0722 * lin((n & 255) / 255)
  );
}
function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const PAIRS = [
  ["text", "bg", 4.5],
  ["text", "surface", 4.5],
  ["text-muted", "bg", 4.5],
  ["text-muted", "surface", 4.5],
  ["text-muted", "surface-2", 4.5],
  ["text-faint", "bg", 4.5],
  ["text-faint", "surface", 4.5],
  ["accent", "bg", 4.5],
  ["accent", "surface", 4.5],
  ["ok", "bg", 4.5],
  ["ok", "surface", 4.5],
  ["bad", "bg", 4.5],
  ["bad", "surface", 4.5],
  ["on-accent", "accent", 4.5],
  ["line-strong", "bg", 3],
  ["line-strong", "surface", 3],
];

let failed = 0;
function run(name, theme) {
  if (!Object.keys(theme).length) {
    console.error(`FAIL ${name}: no colour tokens found`);
    failed++;
    return;
  }
  for (const [fg, bg, min] of PAIRS) {
    if (!theme[fg] || !theme[bg]) {
      console.error(`FAIL ${name}: missing token ${!theme[fg] ? fg : bg}`);
      failed++;
      continue;
    }
    const r = ratio(theme[fg], theme[bg]);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`${ok ? "ok  " : "FAIL"} ${name} ${fg} on ${bg}: ${r.toFixed(2)} (min ${min})`);
  }
}

run("light", light);
run("dark", dark);

if (JSON.stringify(dark) !== JSON.stringify(media)) {
  console.error("FAIL the system-dark block differs from the data-theme dark block");
  failed++;
}

if (failed) {
  console.error(`\n${failed} contrast problem(s).`);
  process.exit(1);
}
console.log("\nAll contrast pairs pass.");
