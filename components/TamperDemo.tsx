"use client";
import { useEffect, useId, useState } from "react";
import { sha256Text } from "@/content/record-check";
import { explorerUrl, tamperRecords, type TamperRecord } from "@/content/tamper-records";
import { homeUi } from "@/content/ui";
import { StatusBadge } from "./StatusBadge";

const t = homeUi.tamper;
const hashText = (text: string) => sha256Text(text, (bytes) => globalThis.crypto.subtle.digest("SHA-256", new Uint8Array(bytes)));

function Panel({ record }: { record: TamperRecord }) {
  const id = useId();
  const [text, setText] = useState(record.text);
  const [result, setResult] = useState<{ text: string; hash: string | null } | null>(null);
  useEffect(() => {
    let cancelled = false;
    hashText(text).then((value) => { if (!cancelled) setResult({ text, hash: value }); }, () => { if (!cancelled) setResult({ text, hash: null }); });
    return () => { cancelled = true; };
  }, [text]);
  const current = result?.text === text ? result : null;
  const hash = current?.hash ?? null;
  const failed = current !== null && current.hash === null;
  const state = failed ? "error" : hash === null ? "busy" : hash === record.hash ? "match" : "alert";
  return <div className={`tamper tamper--${state}`}>
    <div className="tamper__head">
      <h3>{record.label}</h3>
      <p>{record.detail}</p>
    </div>
    <label htmlFor={id}>{t.textLabel}</label>
    <textarea id={id} value={text} onChange={(event) => setText(event.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={12} />
    <div className="tamper__row">
      <p className="tamper__label">{t.anchoredLabel}</p>
      <code className="tamper__hash tamper__hash--anchored">{record.hash}</code>
      <a href={explorerUrl(record.tx)} target="_blank" rel="noopener noreferrer">{t.viewAnchor}</a>
    </div>
    <div className="tamper__row">
      <p className="tamper__label">{t.currentLabel}</p>
      <code className="tamper__hash tamper__hash--current">{hash ?? t.computing}</code>
    </div>
    <div className="tamper__status" aria-live="polite">
      {state === "match" && <><StatusBadge status="match" /><p>{t.matchMessage}</p></>}
      {state === "alert" && <><StatusBadge status="no-match" /><p><strong>{t.alertShout}</strong> {t.alertMessage}</p></>}
      {state === "error" && <p>{t.error}</p>}
    </div>
    <button type="button" className="tamper__reset" onClick={() => setText(record.text)} disabled={text === record.text}>{t.reset}</button>
  </div>;
}

export function TamperDemo() {
  return <div className="tamper-demo">
    <div className="tamper-demo__grid">{tamperRecords.map((record) => <Panel key={record.id} record={record} />)}</div>
    <p className="tamper-demo__note">{t.note}</p>
  </div>;
}
