import { Fragment } from "react";
import { codeMeanings } from "@/content/codes";

// Shows catalog codes such as F23 with a short meaning on hover, focus or tap.
export function CodeText({ text, idPrefix }: { text: string; idPrefix: string }) {
  const parts = text.split(/\b(F\d{1,2})\b/);
  return <>{parts.map((part, i) => {
    const meaning = codeMeanings[part];
    if (!meaning) return <Fragment key={i}>{part}</Fragment>;
    const id = `${idPrefix}-${i}`;
    return <span className="fcode" key={i}>
      <button type="button" className="fcode__tag" aria-describedby={id}>{part}</button>
      <span role="tooltip" id={id} className="fcode__tip">{meaning}</span>
    </span>;
  })}</>;
}
