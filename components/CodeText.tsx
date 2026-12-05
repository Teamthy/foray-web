import { Fragment } from "react";
import { codeMeanings, termMeanings } from "@/content/codes";

// Shows catalog codes such as F23 with a short meaning on hover, focus or tap.
// With terms on, the first use of Arrangement, Accrual, Anticipation or Action in a paragraph does the same.
export function CodeText({ text, idPrefix, terms = false }: { text: string; idPrefix: string; terms?: boolean }) {
  const parts = text.split(/\b(F\d{1,2}|Arrangements?|Accruals?|Anticipations?|Actions?)\b/);
  const seen = new Set<string>();
  return <>{parts.map((part, i) => {
    const term = part.replace(/s$/, "");
    let meaning = codeMeanings[part];
    if (!meaning && terms && termMeanings[term] && !seen.has(term)) { meaning = termMeanings[term]; seen.add(term); }
    if (!meaning) return <Fragment key={i}>{part}</Fragment>;
    const id = `${idPrefix}-${i}`;
    return <span className="fcode" key={i}>
      <button type="button" className="fcode__tag" aria-describedby={id}>{part}</button>
      <span role="tooltip" id={id} className="fcode__tip">{meaning}</span>
    </span>;
  })}</>;
}
