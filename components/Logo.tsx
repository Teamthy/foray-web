import Link from "next/link";

// The FORAY mark and name as the logo. It reads "FORAY home" to screen readers.
// The mark is three ridges of a fingerprint. The two plain ridges are the record. The green
// ridge is the part pinned to the chain. Keep it in step with scripts/make-brand.py.
export function Logo({ href = "/" }: { href?: string }) {
  return <Link href={href} className="site-logo" aria-label="FORAY home">
    <svg className="site-logo__mark" viewBox="8 4 46 58" aria-hidden="true" focusable="false">
      <g fill="none" strokeWidth="5.5" strokeLinecap="round">
        <path d="M17 54V33a21 21 0 0 1 21-21h8" stroke="currentColor" />
        <path d="M27 54V33a11 11 0 0 1 11-11h8" stroke="currentColor" />
        <path d="M37 54V30" stroke="var(--signal)" />
      </g>
    </svg>
    <span aria-hidden="true">foray</span>
  </Link>;
}
