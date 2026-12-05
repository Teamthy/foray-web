import type { ReactNode } from "react";
import { Frame } from "./Frame";

type Props = { id: string; labelledBy?: string; band?: boolean; ledger?: ReactNode; children: ReactNode };

// One full-bleed home section: edge to edge, at least one screen tall, content centred.
export function HomeSection({ id, labelledBy, band = false, ledger, children }: Props) {
  return <section id={id} aria-labelledby={labelledBy} className={`home-section${band ? " home-section--band" : ""}`}>
    <Frame variant="separator" />
    {ledger}
    <div className="container home-section__inner">{children}</div>
  </section>;
}
