"use client";

import Link from "next/link";
import { useState } from "react";
import { navigation } from "@/content/nav";

export function DesktopMenu() {
  const [open, setOpen] = useState<string | null>(null);
  return <nav aria-label="Main" className="desktop-nav">
    <ul className="nav-list">{navigation.map((group) => (
      <li key={group.label} className="nav-group" onKeyDown={(e) => { if (e.key === "Escape") { setOpen(null); (e.currentTarget.querySelector("button") as HTMLButtonElement)?.focus(); } }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null); }}>
        <button type="button" className="nav-trigger" aria-expanded={open === group.label} onClick={() => setOpen(open === group.label ? null : group.label)}>{group.label}</button>
        {open === group.label && <ul className="nav-dropdown">{group.items.map((item) => <li key={item.path}><Link href={item.path} onClick={() => setOpen(null)}>{item.label}</Link></li>)}</ul>}
      </li>
    ))}</ul>
  </nav>;
}
