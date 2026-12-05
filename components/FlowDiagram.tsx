import { homeUi } from "@/content/ui";

const { flow } = homeUi;

function Mark({ ok }: { ok: boolean }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      {ok
        ? <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        : <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />}
    </svg>
  );
}

// The fingerprint diagram: the matching path, and the changed copy that breaks the match.
export function FlowDiagram() {
  return (
    <figure className="flow" aria-label={flow.caption}>
      <ol className="flow__row">
        {flow.path.map(([title, sub], i) => (
          <li key={title} className={`flow__box${i === flow.path.length - 1 ? " flow__box--entry" : ""}`}>
            <strong>{title}</strong><span>{sub}</span>
          </li>
        ))}
      </ol>
      <ol className="flow__row flow__row--change">
        {flow.change.map(([title, sub]) => (
          <li key={title} className="flow__box flow__box--bad"><strong>{title}</strong><span>{sub}</span></li>
        ))}
        <li className="flow__verdict"><span className="flow__badge flow__badge--bad"><Mark ok={false} />{flow.noMatch}</span></li>
      </ol>
      <figcaption className="flow__note">{flow.note}</figcaption>
    </figure>
  );
}
