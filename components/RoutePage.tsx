import Link from "next/link";
import type { ReactNode } from "react";
import { navigation, routes } from "@/content/nav";
import { loadPage } from "@/content/loader";
import type { ContentItem } from "@/content/types";
import { ui } from "@/content/ui";
import { Breadcrumb } from "./Breadcrumb";
import { Card } from "./Card";
import { TableOfContents } from "./TableOfContents";

function Band({ route, title }: { route: string; title: string }) {
  return <header className="page-band"><div className="container"><div className="text-width">
    {route !== "/" && <Breadcrumb path={route} />}
    <h1>{title}</h1>
  </div></div></header>;
}

function Body({ items }: { items: readonly ContentItem[] }) {
  const unbuilt = items.every((item) => item.status === "placeholder");
  return <div className="page-body">
    {items.map((item) => item.kind === "heading"
      ? <h2 id={item.id} key={item.id}>{item.text}</h2>
      : <p key={item.id} className={item.kind === "label" ? "eyebrow" : undefined}>{item.text}</p>)}
    {unbuilt && <p className="hint">{ui.notBuilt}</p>}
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

function Children({ route }: { route: string }) {
  const group = navigation.find((g) => g.items.some((i) => i.path === route));
  const items = (group?.items ?? []).filter((i) => i.path !== route);
  return <div className="container"><div className="page-cards">
    {items.map((item) => <Card key={item.path} href={item.path}><h3>{item.label}</h3><p>{ui.summaryPlaceholder}</p></Card>)}
  </div></div>;
}

function Frame({ children, className }: { children: ReactNode; className: string }) {
  return <div className="container"><div className={className}>{children}</div></div>;
}

export function RoutePage({ route }: { route: string }) {
  const meta = routes[route];
  if (!meta) throw new Error(`Unknown route: ${route}`);
  const items = loadPage(route).filter((item) => item.id !== "title");
  const band = <Band route={route} title={meta.label} />;
  switch (meta.template) {
    case "article":
      return <main id="main">{band}<Frame className="page-article"><Body items={items} /><Contents items={items} /></Frame></main>;
    case "reference":
      return <main id="main">{band}<Frame className="page-reference"><SectionNav route={route} /><Body items={items} /><Contents items={items} /></Frame></main>;
    case "example":
      return <main id="main">{band}<Frame className="page-example"><Body items={items} />
        <aside className="page-record"><p>{ui.recordLabel}</p><pre><code>{ui.recordPlaceholder}</code></pre></aside></Frame></main>;
    case "index":
      return <main id="main">{band}<Children route={route} /></main>;
    case "legal":
      return <main id="main">{band}<Frame className="page-legal"><Body items={items} /></Frame></main>;
    case "home":
      throw new Error("The home page has its own layout, see app/page.tsx");
  }
}
