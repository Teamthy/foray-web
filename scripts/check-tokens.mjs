// Token lint: colours and font names live only in app/tokens.css.
// Scans CSS, TS and TSX under app/, components/ and content/.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const DIRS = ["app", "components", "content"];
const ALLOWED = new Set(["app/tokens.css"]);
const EXT = /\.(css|ts|tsx)$/;

const RULES = [
  { name: "hex colour", re: /(?<![\w&/])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b(?![\w-])/g, css: true },
  { name: "rgb/hsl/oklch colour", re: /\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb)\(/g },
  { name: "font name", re: /font-family\s*:\s*(?!\s|var\(|inherit|initial)[^;]+/g, css: true },
];

function* walk(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (e === "node_modules" || e === ".next") continue;
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (EXT.test(p)) yield p;
  }
}

let problems = 0;
for (const d of DIRS) {
  let files = [];
  try { files = [...walk(join(root, d))]; } catch { continue; }
  for (const f of files) {
    const rel = relative(root, f);
    if (ALLOWED.has(rel)) continue;
    const isCss = rel.endsWith(".css");
    readFileSync(f, "utf8").split("\n").forEach((line, i) => {
      for (const r of RULES) {
        if (r.css && !isCss && r.name === "font name") continue;
        r.re.lastIndex = 0;
        if (r.re.test(line)) {
          console.error(`${rel}:${i + 1}: ${r.name} outside tokens.css: ${line.trim()}`);
          problems++;
        }
      }
    });
  }
}

if (problems) {
  console.error(`\n${problems} token problem(s). Use a token from app/tokens.css.`);
  process.exit(1);
}
console.log("Token lint passed.");
