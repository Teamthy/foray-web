import Link from "next/link";
import { routes } from "@/content/nav";
import { h } from "@/content/home";
import { homeUi } from "@/content/ui";
import { FooterWordmark } from "./FooterWordmark";
import { Logo } from "./Logo";
import { ThemeSwitch } from "./ThemeSwitch";

const columns: readonly (readonly string[])[] = [
  ["/companion", "/trust-model", "/proofs", "/about"],
  ["/specification", "/specs/custody-model", "/specs/verifier", "/glossary"],
  ["/docs", "/implementers", "/examples", "/guides"],
];

export function Footer() {
  const email = h("information-address").split("— ")[1];
  return <footer className="site-footer">
    <FooterWordmark />
    <div className="container site-footer__top">
      <div className="site-footer__about">
        <Logo />
        <p>{h("footer-about")}</p>
        <ThemeSwitch />
      </div>
      <nav aria-label="Footer" className="site-footer__grid">
        {columns.map((paths, i) => <div key={homeUi.footerColumns[i]}>
          <h2>{homeUi.footerColumns[i]}</h2>
          <ul>{paths.map((path) => <li key={path}><Link href={path}>{routes[path].label}</Link></li>)}</ul>
        </div>)}
      </nav>
    </div>
    <div className="container site-footer__bottom">
      <p>{homeUi.copyright}. {h("licence")}</p>
      <ul>
        <li><Link href="/licence">{routes["/licence"].label}</Link></li>
        <li><Link href="/glossary">{routes["/glossary"].label}</Link></li>
        <li><a href={`mailto:${email}`}>{homeUi.contact}</a></li>
      </ul>
    </div>
  </footer>;
}
