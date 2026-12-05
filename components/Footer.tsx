import Link from "next/link";
import { navigation, routes } from "@/content/nav";
import { FooterWordmark } from "./FooterWordmark";
import { loadPage } from "@/content/loader";

export function Footer() {
  const information = loadPage("/").find((item) => item.id === "information-address");
  const licence = loadPage("/licence").find((item) => item.id === "body");
  const columns = [navigation[0], navigation[1], navigation[2], { label: "Examples and guides", items: [...navigation[3].items, ...navigation[4].items] }];
  return <footer className="site-footer"><FooterWordmark /><div className="container">
    <nav aria-label="Footer" className="site-footer__grid">{columns.map((group) => <div key={group.label}><h2>{group.label}</h2><ul>{group.items.map((item) => <li key={item.path}><Link href={item.path}>{item.label}</Link></li>)}</ul></div>)}</nav>
    <p>{licence?.text} <Link href="/licence">{routes["/licence"].label}</Link></p><p>{information?.text}</p>
  </div></footer>;
}
