import Link from "next/link";

// The FORAY name as the logo. It reads "FORAY home" to screen readers.
export function Logo({ href = "/" }: { href?: string }) {
  return <Link href={href} className="site-logo" aria-label="FORAY home">
    <span aria-hidden="true">foray</span>
  </Link>;
}
