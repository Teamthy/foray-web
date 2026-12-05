"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { navigation, tryIt } from "@/content/nav";

const themeKey = "foray-theme";
type Theme = "system" | "light" | "dark";
let fallbackTheme: Theme = "system";
function getTheme(): Theme {
  try {
    const value = localStorage.getItem(themeKey);
    return value === "light" || value === "dark" ? value : "system";
  } catch { return fallbackTheme; }
}
function subscribeTheme(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("foray-theme-change", update);
  return () => { window.removeEventListener("storage", update); window.removeEventListener("foray-theme-change", update); };
}
function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "system");
  function change(value: Theme) {
    fallbackTheme = value;
    try { if (value === "system") localStorage.removeItem(themeKey); else localStorage.setItem(themeKey, value); } catch { /* The choice remains active for this page. */ }
    if (value === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
    window.dispatchEvent(new Event("foray-theme-change"));
  }
  return <label className="theme-switch">Theme <select value={theme} onChange={(e) => change(e.target.value as Theme)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>;
}

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-name">FORAY</Link>
        <nav aria-label="Main" className="desktop-nav">
          <ul className="nav-list">{navigation.map((group) => (
            <li key={group.label} className="nav-group" onKeyDown={(e) => { if (e.key === "Escape") { setOpen(null); (e.currentTarget.querySelector("button") as HTMLButtonElement)?.focus(); } }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null); }}>
              <button type="button" className="nav-trigger" aria-expanded={open === group.label} onClick={() => setOpen(open === group.label ? null : group.label)}>{group.label}</button>
              {open === group.label && <ul className="nav-dropdown">{group.items.map((item) => <li key={item.path}><Link href={item.path} onClick={() => setOpen(null)}>{item.label}</Link></li>)}</ul>}
            </li>
          ))}</ul>
        </nav>
        <div className="header-actions"><ThemeSwitch /><a className="header-try" href={tryIt.url} rel="noopener">Try it</a><button ref={menuButton} className="mobile-menu-button" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Menu</button></div>
      </div>
      <dialog ref={dialog} className="mobile-dialog" aria-label="Navigation" onClose={() => menuButton.current?.focus()}>
        <div className="mobile-dialog__top"><span>FORAY</span><button type="button" onClick={() => dialog.current?.close()}>Close menu</button></div>
        <nav aria-label="Mobile"><ul className="mobile-groups">{navigation.map((group) => <li key={group.label}><details><summary>{group.label}</summary><ul>{group.items.map((item) => <li key={item.path}><Link href={item.path} onClick={() => dialog.current?.close()}>{item.label}</Link></li>)}</ul></details></li>)}</ul></nav>
        <a className="header-try" href={tryIt.url} rel="noopener">Try it</a>
      </dialog>
    </header>
  );
}
