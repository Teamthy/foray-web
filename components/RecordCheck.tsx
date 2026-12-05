"use client";
import { useEffect, useId, useMemo, useState } from "react";
import { productPanel as content } from "@/content/product-panel";
import { createRecordChecker, sha256Text } from "@/content/record-check";
import { Fingerprint } from "./Fingerprint";
import { StatusBadge } from "./StatusBadge";

type Result = { text: string; stored: string; recomputed: string; matches: boolean } | { text: string; error: true };
const hashSample = (text: string) => sha256Text(text, (bytes) => globalThis.crypto.subtle.digest("SHA-256", new Uint8Array(bytes)));

export function RecordCheck({ sample }: { sample: string }) {
  const recordId = useId();
  const [text, setText] = useState(sample);
  const [result, setResult] = useState<Result | null>(null);
  const checker = useMemo(() => createRecordChecker(sample, hashSample), [sample]);
  useEffect(() => {
    let cancelled = false;
    checker.check(text).then((value) => { if (!cancelled) setResult({ text, ...value }); }, () => { if (!cancelled) setResult({ text, error: true }); });
    return () => { cancelled = true; };
  }, [checker, text]);
  const current = result?.text === text ? result : null;
  return <div className="ui-record-check">
    <div className="ui-record-grid">
      <div><label htmlFor={recordId}>{content.recordLabel}</label><textarea id={recordId} value={text} onChange={(event) => setText(event.target.value)} spellCheck={false} />
        <p>{content.storedLabel}</p>{current && !("error" in current) ? <Fingerprint value={current.stored} label={content.copyStored} /> : <p>{content.computing}</p>}
      </div>
      <div><p>{content.recomputedLabel}</p>{current && !("error" in current) ? <Fingerprint value={current.recomputed} label={content.copyRecomputed} /> : <p>{content.computing}</p>}</div>
    </div>
    <div aria-live="polite">{current && ("error" in current ? <p>{content.error}</p> : <StatusBadge status={current.matches ? "match" : "no-match"} />)}</div>
    <p>{content.caption}</p>{content.explanation.startsWith("[") ? null : <p>{content.explanation}</p>}
  </div>;
}
