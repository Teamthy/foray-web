import Link from "next/link";

// The FORAY mark: four dots for the four parts a record can carry. The name reads "FORAY" to screen readers.
export function Logo({ href = "/" }: { href?: string }) {
  return <Link href={href} className="site-logo" aria-label="FORAY home">
    <svg viewBox="0 0 24 24" aria-hidden="true" className="site-logo__mark"><circle cx="5" cy="13" r="3" /><circle cx="12" cy="7" r="3" /><circle cx="19" cy="13" r="3" /><circle cx="12" cy="19" r="2" opacity=".55" /></svg>
    <span aria-hidden="true">foray</span>
  </Link>;
}
