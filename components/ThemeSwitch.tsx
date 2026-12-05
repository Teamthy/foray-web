"use client";

import { ui } from "@/content/ui";
import { useSyncExternalStore } from "react";

// One button. A tap switches between light and dark.
const themeKey = "foray-theme";
type Theme = "light" | "dark";
let fallbackTheme: Theme = "dark";
function getTheme(): Theme {
  try { return localStorage.getItem(themeKey) === "light" ? "light" : "dark"; } catch { return fallbackTheme; }
}
function subscribeTheme(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("foray-theme-change", update);
  return () => { window.removeEventListener("storage", update); window.removeEventListener("foray-theme-change", update); };
}
export function ThemeSwitch({ preview }: { preview?: "hover" | "focus" | "active" } = {}) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "dark" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  function toggle() {
    fallbackTheme = next;
    try { localStorage.setItem(themeKey, next); } catch { /* The choice remains active for this page. */ }
    document.documentElement.dataset.theme = next;
    window.dispatchEvent(new Event("foray-theme-change"));
  }
  const label = next === "light" ? ui.toLight : ui.toDark;
  return <button type="button" className="theme-switch" data-preview={preview} onClick={toggle} aria-label={label} title={label}>
    {theme === "dark"
      ? <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
      : <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>}
  </button>;
}
