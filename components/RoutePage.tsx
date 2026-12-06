import Link from "next/link";
import type { ReactNode } from "react";
import { navigation, routes } from "@/content/nav";
import { loadPage } from "@/content/loader";
import type { ContentItem } from "@/content/types";
import { ui } from "@/content/ui";
import { downloads } from "@/content/downloads";
import { Card } from "./Card";
import { CodeBlock } from "./CodeBlock";
import { Table } from "./Table";
import { CodeText } from "./CodeText";
import { RecordBox } from "./RecordBox";
import { TamperDemo } from "./TamperDemo";
import { TableOfContents } from "./TableOfContents";

function Band({ title }: { title: string }) {
  return <header className="page-band"><div className="container"><div className="text-width">
    <h1>{title}</h1>
  </div></div></header>;
}

// A whole JSON record, formatted or on one line.
const kaspaTx = (text: string) => (/^[0-9a-f]{64}$/.test(text) ? `https://explorer.kaspa.org/txs/${text}` : null);
const isRecord = (text: string) => /^\{\s*"F\d/.test(text) && text.trimEnd().endsWith("}");

function BodyItem({ item, caption, terms }: { item: ContentItem; caption: string; terms: boolean }) {
  if (item.id === "demo") return <TamperDemo />;
  switch (item.kind) {
    case "heading": return <h2 id={item.id}>{item.text}</h2>;
    case "code": case "paragraph": if (isRecord(item.text)) return <RecordBox text={item.text} label={item.text.includes("\n") ? ui.recordFormatted : ui.recordCanonical} />;
      if (item.kind === "paragraph" && item.id.startsWith("h") && kaspaTx(item.text)) return <p className="page-anchor"><a href={kaspaTx(item.text)!} target="_blank" rel="noopener noreferrer">{item.text}</a></p>;
      if (item.kind === "paragraph") return <p><CodeText text={item.text} idPrefix={item.id} terms={terms} /></p>;
      return <CodeBlock samples={[{ language: ui.codeLanguage, code: item.text }]} />;
    case "table": {
      const [head, ...rows] = item.text.split("\n").map((line) => line.split("\t"));
      return <Table caption={caption} headers={head} rows={rows} />;
    }
    default: return <p className={item.kind === "label" ? "eyebrow" : undefined}>{item.kind === "label" ? item.text : <CodeText text={item.text} idPrefix={item.id} terms={terms} />}</p>;
  }
}

function Body({ items, route }: { items: readonly ContentItem[]; route: string }) {
  const unbuilt = items.every((item) => item.status === "placeholder");
  // Each table is captioned with the heading above it.
  const captions = items.map((_, index) => items.slice(0, index + 1).reverse().find((item) => item.kind === "heading")?.text ?? "");
  return <div className="page-body">
    {items.map((item, index) => <BodyItem key={item.id} item={item} caption={captions[index]} terms={route.startsWith("/examples")} />)}
    {unbuilt && <p className="hint">{ui.notBuilt}</p>}
    {(downloads[route] ?? []).map((group) => <section key={group.heading} className="page-downloads">
      <h2>{group.heading}</h2>
      <p>{group.intro}</p>
      <ul>{group.links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
    </section>)}
  </div>;
}

function headings(items: readonly ContentItem[]) {
  return items.filter((item) => item.kind === "heading").map((item) => ({ id: item.id, label: item.text }));
}

function Contents({ items }: { items: readonly ContentItem[] }) {
  const list = headings(items);
  return list.length > 1 ? <aside className="page-toc"><TableOfContents items={list} /></aside> : null;
}

function SectionNav({ route }: { route: string }) {
  const group = navigation.find((g) => g.items.some((i) => i.path === route));
  if (!group) return null;
  return <nav className="page-nav" aria-label={ui.sectionNav}><p>{group.label}</p><ul>
    {group.items.map((item) => <li key={item.path}><Link className="ui-link" href={item.path} aria-current={item.path === route ? "page" : undefined}>{item.label}</Link></li>)}
  </ul></nav>;
}

// A card's summary is the first sentence of the page's opening paragraph.
function summary(path: string): string {
  const lead = loadPage(path).find((item) => item.kind === "paragraph" && item.status !== "placeholder" && !item.text.startsWith("Version"));
  return lead ? lead.text.split("\n")[0].split(/(?<=\.)\s/)[0] : "";
}

function Children({ route }: { route: string }) {
  const group = navigation.find((g) => g.items.some((i) => i.path === route));
  const items = (group?.items ?? []).filter((i) => i.path !== route);
  return <div className="container"><div className="page-cards">
    {items.map((item) => <Card key={item.path} href={item.path}><h3>{item.label}</h3>{summary(item.path) && <p>{summary(item.path)}</p>}</Card>)}
  </div></div>;
}

function Frame({ children, className }: { children: ReactNode; className: string }) {
  return <div className="container"><div className={className}>{children}</div></div>;
}

export function RoutePage({ route }: { route: string }) {
  const meta = routes[route];
  if (!meta) throw new Error(`Unknown route: ${route}`);
  const items = loadPage(route).filter((item) => item.id !== "title");
  const band = <Band title={meta.label} />;
  switch (meta.template) {
    case "article":
      return <main id="main">{band}<Frame className="page-article"><Body items={items} route={route} /><Contents items={items} /></Frame></main>;
    case "reference":
      return <main id="main">{band}<Frame className="page-reference"><SectionNav route={route} /><Body items={items} route={route} /><Contents items={items} /></Frame></main>;
    case "example":
      return items.some((item) => item.kind === "code")
        ? <main id="main">{band}<Frame className="page-article"><Body items={items} route={route} /><Contents items={items} /></Frame></main>
        : <main id="main">{band}<Frame className="page-example"><Body items={items} route={route} />
          <aside className="page-record"><p>{ui.recordLabel}</p><pre><code>{ui.recordPlaceholder}</code></pre></aside></Frame></main>;
    case "index":
      return <main id="main">{band}<Children route={route} /></main>;
    case "legal":
      return <main id="main">{band}<Frame className="page-legal"><Body items={items} route={route} /></Frame></main>;
    case "home":
      throw new Error("The home page has its own layout, see app/page.tsx");
  }
}
