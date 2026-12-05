"use client";
import { useEffect, useMemo, useState } from "react";
import { ui } from "@/content/ui";
import { createCopyController, type CopyState } from "@/content/component-logic";

type Props = { value: string; label: string; disabled?: boolean; preview?: "hover" | "focus" | "active" };
export function CopyButton({ value, label, disabled, preview }: Props) {
  const [state, setState] = useState<CopyState>("idle");
  const controller = useMemo(() => createCopyController(setState, (fn, ms) => window.setTimeout(fn, ms), (id) => window.clearTimeout(id)), []);
  useEffect(() => () => controller.dispose(), [controller]);
  return <span className="copy-control"><button className="ui-copy" type="button" disabled={disabled} data-preview={preview} aria-label={label} onClick={() => controller.run(value, (text) => navigator.clipboard.writeText(text))}>{label}</button><span className="copy-status" role="status" aria-live="polite">{state === "copied" ? ui.copied : state === "failed" ? ui.copyFailed : ""}</span></span>;
}
