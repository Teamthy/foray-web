import type { ReactNode } from "react";
import { ChevronIcon } from "./icons";
export function Accordion({ items }: { items: readonly { question: string; answer: ReactNode }[] }) {
  return <div className="ui-accordion">{items.map((item) => <details key={item.question}><summary><span>{item.question}</span><ChevronIcon /></summary><div className="ui-accordion__answer">{item.answer}</div></details>)}</div>;
}
