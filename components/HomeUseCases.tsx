"use client";
import { useId, useState, type ReactNode } from "react";
import { ChevronIcon } from "./icons";

type Item = { title: string; body: string; icon: ReactNode };

// A one-open-at-a-time list. Each row is a real button, so it works with the keyboard.
export function HomeUseCases({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return <ul className="home-cases">
    {items.map((item, index) => {
      const expanded = index === open;
      return <li key={item.title} className={expanded ? "is-open" : undefined}>
        <button type="button" aria-expanded={expanded} aria-controls={`${id}-${index}`} onClick={() => setOpen(index)}>
          <span className="home-cases__icon">{item.icon}</span>
          <span className="home-cases__title">{item.title}</span>
          <ChevronIcon className="ui-icon home-cases__chevron" />
        </button>
        <p id={`${id}-${index}`} hidden={!expanded}>{item.body}</p>
      </li>;
    })}
  </ul>;
}
