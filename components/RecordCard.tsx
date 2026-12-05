import { createHash } from "node:crypto";
import { homeUi } from "@/content/ui";

// One sample business record, drawn as a card. Every value is a labelled sample.
// The fingerprint is the real SHA-256 of the sample fields, worked out at build time.
export function RecordCard() {
  const r = homeUi.record;
  const fingerprint = createHash("sha256").update(r.fields.map(([k, v]) => `${k}=${v}`).join("\n")).digest("hex");
  return <figure className="home-record" aria-label={r.aria}>
    <div className="home-record__top"><span className="home-record__kind">{r.kind}</span><span className="ui-sample-tag">{r.sample}</span></div>
    <dl className="home-record__fields">
      {r.fields.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
    <div className="home-record__print">
      <span>{r.fingerprintLabel}</span>
      <code>{fingerprint.slice(0, 16)}<span aria-hidden="true">…</span>{fingerprint.slice(-8)}</code>
    </div>
    <figcaption className="home-record__status"><span className="home-record__dot" aria-hidden="true" />{r.status}</figcaption>
  </figure>;
}
