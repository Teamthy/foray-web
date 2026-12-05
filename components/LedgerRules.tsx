import type { CSSProperties } from "react";

export function LedgerRules() {
  return <svg className="ui-ledger" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
    {Array.from({ length: 52 }, (_, i) => <line key={i} className={i % 4 === 3 ? "ui-ledger__line ui-ledger__line--strong" : "ui-ledger__line"} style={{ "--ledger-index": i } as CSSProperties} x1="0" x2="0" y1="0" y2="100%" />)}
  </svg>;
}
