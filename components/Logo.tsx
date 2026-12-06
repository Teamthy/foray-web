import Link from "next/link";
import { logoBars, logoRadius } from "./logo-paths";

// The FORAY mark and name as the logo. It reads "FORAY home" to screen readers.
// The mark is "Ledger F": four bars of falling length, cut out of a tile in the text colour
// (black on light, white on dark). The shapes are generated: keep it in step with scripts/make-brand.py.
export function Logo({ href = "/" }: { href?: string }) {
  return <Link href={href} className="site-logo" aria-label="FORAY home">
    <svg className="site-logo__mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx={logoRadius} fill="currentColor" />
      {logoBars.map(([x, y, w, h]) => <rect key={y} x={x} y={y} width={w} height={h} fill="var(--bg)" />)}
    </svg>
    <span aria-hidden="true">foray</span>
  </Link>;
}
