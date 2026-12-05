import Link from "next/link";
import type { ReactNode } from "react";
export function Card({ children, href, preview }: { children: ReactNode; href?: string; preview?: "hover" | "focus" }) {
  return href ? <Link className="ui-card ui-card--link" href={href} data-preview={preview}>{children}</Link> : <div className="ui-card">{children}</div>;
}
