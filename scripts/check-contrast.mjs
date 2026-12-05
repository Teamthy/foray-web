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

// Composite the 40% signal rule (the green ledger colour) over the page background, quantized to sRGB bytes.
function compositeRule(background, accent) {
  const channel = (hex, offset) => parseInt(hex.slice(offset, offset + 2), 16);
  const channels = [1, 3, 5].map((offset) => Math.round(channel(background, offset) * 0.6 + channel(accent, offset) * 0.4));
  return "#" + channels.map((value) => value.toString(16).padStart(2, "0")).join("");
}

let failed = 0;
const root = block(/^:root\s*\{/m) ?? "";
if (!/--rule-strong:\s*color-mix\(in srgb,\s*var\(--signal\)\s+40%,\s*transparent\)\s*;/.test(root)) {
  console.error("FAIL rule-strong must be the 40% signal mix specified for this check");
  failed++;
}
for (const themeBlock of [block(/:root\[data-theme="dark"\]\s*\{/), block(/:root:not\(\[data-theme\]\)\s*\{/)]) {
  if (/--rule-strong\s*:/.test(themeBlock ?? "")) {
    console.error("FAIL rule-strong must not be overridden in the dark theme");
    failed++;
  }
}
function run(name, theme) {
  if (!Object.keys(theme).length) {
    console.error(`FAIL ${name}: no colour tokens found`);
    failed++;
    return;
  }
  if (theme.text && theme.bg && theme.signal) {
    const measured = ratio(theme.text, compositeRule(theme.bg, theme.signal));
    const ok = measured >= 4.5;
    if (!ok) failed++;
    console.log(`${ok ? "ok  " : "FAIL"} ${name} text on rule-strong over bg: ${measured.toFixed(2)} (min 4.5)`);
  } else {
    console.error(`FAIL ${name}: missing text, bg or signal for rule-strong`);
    failed++;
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
