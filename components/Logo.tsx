import Link from "next/link";
import { logoBar, logoFourA } from "./logo-paths";

// The FORAY mark and name as the logo. It reads "FORAY home" to screen readers.
// The mark is a 4A tile: a square in the text colour (black on light, white on dark) with a bar
// down the left edge and a bold 4A cut out of it. 4A are the four kinds of record parts.
// The shapes are generated: keep it in step with scripts/make-brand.py.
export function Logo({ href = "/" }: { href?: string }) {
  return <Link href={href} className="site-logo" aria-label="FORAY home">
    <svg className="site-logo__mark" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <rect width="64" height="64" fill="currentColor" />
      <rect x={logoBar - 3} width="3" height="64" fill="var(--bg)" />
      <path d={logoFourA} fill="var(--bg)" />
    </svg>
    <span aria-hidden="true">foray</span>
  </Link>;
}
