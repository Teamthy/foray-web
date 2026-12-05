"use client";
import { ui } from "@/content/ui";
import { useEffect, useState } from "react";
export type ContentsItem = { id: string; label: string };
export function TableOfContents({ items, label = ui.contents, preview }: { items: readonly ContentsItem[]; label?: string; preview?: "hover" | "focus" | "active" }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const headings = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => !!el);
    const update = () => { let current = headings[0]?.id ?? ""; for (const el of headings) if (el.getBoundingClientRect().top <= parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ui-toc-active-offset")) * parseFloat(getComputedStyle(document.documentElement).fontSize)) current = el.id; setActive(current); };
    update(); window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);
  return <nav className="ui-toc" aria-label={label}><p>{label}</p><ul>{items.map((item) => <li key={item.id}><a className="ui-link" data-preview={preview} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>{item.label}</a></li>)}</ul></nav>;
}
