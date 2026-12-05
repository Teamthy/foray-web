import Link from "next/link";
import type { ReactNode } from "react";
export function TextLink({ href, children, inline = false, preview }: { href: string; children: ReactNode; inline?: boolean; preview?: "hover" | "focus" | "active" }) {
  return <Link className={`ui-link${inline ? " ui-link--inline" : ""}`} href={href} data-preview={preview}>{children}</Link>;
}
