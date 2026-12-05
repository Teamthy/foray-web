import type { ReactNode } from "react";

type Props = {
  id: string;
  labelledBy?: string;
  variant?: "hero" | "cta" | "grid" | "default";
  ledger?: ReactNode;
  children: ReactNode;
};

// One full-width home band. A dashed rule runs across the top, with a marker at each edge of the frame.
export function HomeSection({ id, labelledBy, variant = "default", ledger, children }: Props) {
  return <section id={id} aria-labelledby={labelledBy} className={`home-section home-section--${variant}`}>
    {ledger}
    <div className="container home-section__inner">{children}</div>
  </section>;
}

// Small label above a heading, written "- LABEL".
export function HomeHead({ label, id, title, align = "center", children }: { label?: string; id: string; title: string; align?: "center" | "start"; children?: ReactNode }) {
  return <div className={`home-head home-head--${align}`}>
    {label ? <p className="home-label">{label}</p> : null}
    <h2 id={id}>{title}</h2>
    {children}
  </div>;
}

// A bordered grid. Cells share dashed rules, like a ruled ledger.
export function HomeGrid({ columns, children }: { columns: 2 | 3; children: ReactNode }) {
  return <div className={`home-grid home-grid--${columns}`}>{children}</div>;
}
