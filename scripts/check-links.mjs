// Link check: every internal link written in app/, components/ and content/
// must point at a route that exists under app/. Routes with a [param] match any value.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;

function* walk(dir) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (e === "node_modules" || e === ".next") continue;
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}

const routes = new Set(["/"]);
const appDir = join(root, "app");
for (const f of walk(appDir)) {
  if (!/\/page\.(tsx|ts|mdx)$/.test(f)) continue;
  const dir = f.slice(appDir.length, f.lastIndexOf("/"));
  const parts = dir.split("/").filter((s) => s && !/^\(.*\)$/.test(s) && !s.startsWith("@"));
  routes.add("/" + parts.join("/"));
}
for (const f of ["sitemap.ts", "robots.ts"]) {
  try { statSync(join(appDir, f)); routes.add("/" + f.replace(/\.ts$/, ".xml").replace("robots.xml", "robots.txt")); } catch {}
}

const patterns = [...routes].map((r) => new RegExp("^" + r.replace(/\[\.\.\.[^\]]+\]/g, ".+").replace(/\[[^\]]+\]/g, "[^/]+") + "$"));

let problems = 0;
for (const d of ["app", "components", "content"]) {
  let files = [];
  try { files = [...walk(join(root, d))]; } catch { continue; }
  for (const f of files) {
    if (!/\.(tsx?|mdx?)$/.test(f)) continue;
    readFileSync(f, "utf8").split("\n").forEach((line, i) => {
      for (const m of line.matchAll(/(?:href|to)\s*[=:]\s*["'`](\/[^"'`#?\s]*)/g)) {
        const target = m[1].replace(/\/$/, "") || "/";
        if (!patterns.some((p) => p.test(target))) {
          console.error(`${f.slice(root.length)}:${i + 1}: link to ${m[1]} has no matching route`);
          problems++;
        }
      }
    });
  }
}

if (problems) {
  console.error(`\n${problems} broken internal link(s).`);
  process.exit(1);
}
console.log(`Link check passed (${routes.size} routes known).`);
