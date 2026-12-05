import type { ReactNode } from "react";
export function Callout({ children, variant = "note" }: { children: ReactNode; variant?: "note" | "caution" }) { return <aside className={`ui-callout ui-callout--${variant}`}>{children}</aside>; }
