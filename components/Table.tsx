import type { ReactNode } from "react";
export function Table({ headers, rows, caption }: { headers: readonly string[]; rows: readonly (readonly ReactNode[])[]; caption: string }) {
  return <div className="ui-table-wrap" role="region" aria-label={caption}><table className="ui-table"><caption>{caption}</caption><thead><tr>{headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
}
