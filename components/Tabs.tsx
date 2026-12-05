"use client";
import { useId, useRef, useState, type ReactNode, type KeyboardEvent } from "react";
import { nextTabIndex } from "@/content/component-logic";

export type Tab = { label: string; content: ReactNode; disabled?: boolean };
export function Tabs({ tabs, label, preview }: { tabs: readonly Tab[]; label: string; preview?: "hover" | "focus" | "active" }) {
  const id = useId();
  const [active, setActive] = useState(() => Math.max(0, tabs.findIndex((tab) => !tab.disabled)));
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = nextTabIndex(index, event.key, tabs.map((tab) => !!tab.disabled));
    setActive(next); refs.current[next]?.focus();
  }
  return <div className="ui-tabs"><div role="tablist" aria-label={label} className="ui-tab-list">{tabs.map((tab, i) => <button key={i} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" data-preview={i === active ? preview : undefined} id={`${id}-tab-${i}`} aria-controls={`${id}-panel-${i}`} aria-selected={active === i} disabled={tab.disabled} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={(event) => onKeyDown(event, i)}>{tab.label}</button>)}</div>{tabs.map((tab, i) => <div key={i} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={active !== i} tabIndex={0}>{tab.content}</div>)}</div>;
}
