"use client";

import { useSyncExternalStore } from "react";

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
export function ThemeSwitch() {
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
