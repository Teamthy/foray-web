// Source check: the saved site text must not change, every route has a source,
// and every content item marked "approved" quotes its source page word for word.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const root = new URL("..", import.meta.url);
const dir = new URL("../content/source/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("MANIFEST.json", dir), "utf8"));
const norm = (s) => s.replace(/\s+/g, " ").trim();
let problems = 0;
const fail = (m) => { console.error("FAIL " + m); problems++; };

const texts = new Map();
for (const e of manifest.entries) {
  let buf;
  try { buf = readFileSync(new URL(e.file, dir)); } catch { fail(`${e.route}: missing file ${e.file}`); continue; }
  const sha = createHash("sha256").update(buf).digest("hex");
  if (sha !== e.sha256) fail(`${e.route}: ${e.file} changed since it was captured (hash differs)`);
  const text = buf.toString("utf8");
  const [l1, l2] = text.split("\n");
  if (!l1?.startsWith("SOURCE: ") || !l1.includes(manifest.origin)) fail(`${e.route}: ${e.file} has no SOURCE header for ${manifest.origin}`);
  if (l2?.replace("CAPTURED: ", "").trim() !== e.capturedAt) fail(`${e.route}: capture date differs from the manifest`);
  texts.set(e.route, norm(text));
}

const { pages } = await import(new URL("content/pages.ts", root).href);
// /licence and /proofs/technical have no page of their own on the old site. Their approved items quote /proofs or the home page.
const NO_PAGE_OF_ITS_OWN = new Set(["/licence", "/proofs/technical"]);
for (const route of Object.keys(pages)) {
  if (!texts.has(route) && !NO_PAGE_OF_ITS_OWN.has(route)) fail(`${route}: no source file in the manifest`);
}

let approved = 0;
for (const [route, items] of Object.entries(pages)) {
  for (const item of items) {
    if (item.status !== "approved") continue;
    approved++;
    const src = texts.get(item.source.page);
    if (!src) { fail(`${route}/${item.id}: source page ${item.source.page} has no source file`); continue; }
    if (!src.includes(norm(item.text))) fail(`${route}/${item.id}: text is not a word-for-word quote of ${item.source.page}`);
  }
}

if (problems) { console.error(`\n${problems} source problem(s).`); process.exit(1); }
console.log(`Source check passed (${manifest.entries.length} source files, ${approved} approved items quoted).`);
