"use client";

import { ui } from "@/content/ui";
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
export function ThemeSwitch({ preview }: { preview?: "hover" | "focus" | "active" } = {}) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "system");
  function change(value: Theme) {
    fallbackTheme = value;
    try { if (value === "system") localStorage.removeItem(themeKey); else localStorage.setItem(themeKey, value); } catch { /* The choice remains active for this page. */ }
    if (value === "system") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = value;
    window.dispatchEvent(new Event("foray-theme-change"));
  }
  return <label className="theme-switch">{ui.theme} <select data-preview={preview} value={theme} onChange={(e) => change(e.target.value as Theme)}><option value="system">{ui.system}</option><option value="light">{ui.light}</option><option value="dark">{ui.dark}</option></select></label>;
}
