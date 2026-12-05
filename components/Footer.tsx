import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <p>
              <strong>{site.name}</strong>
            </p>
            <p>{site.footer.blurb}</p>
          </div>
          <nav aria-label="Footer">
            <h2>{site.footer.exploreHeading}</h2>
            <ul>
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>{site.footer.contactHeading}</h2>
            <ul>
              {site.contact.details.slice(0, 2).map((d) => (
                <li key={d.label}>
                  {d.label}: {d.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p>
          <Link href={site.footer.designSystemLink.href}>
            {site.footer.designSystemLink.label}
          </Link>
        </p>
        <p className="hint">{site.footer.legal}</p>
      </div>
    </footer>
  );
}
