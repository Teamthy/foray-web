import type { ReactNode } from "react";
import { homeUi } from "@/content/ui";

// A picture of a FORAY records dashboard. Every figure and row is a labelled sample.
const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const icons: Record<string, ReactNode> = {
  home: <path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />,
  records: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></>,
  anchors: <><circle cx="12" cy="5" r="2" /><path d="M12 7v13M5 13a7 7 0 0 0 14 0M8 11h8" /></>,
  streams: <path d="M4 7h11M4 12h16M4 17h8M18 4l3 3-3 3" />,
  verify: <><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  custody: <><rect x="4" y="10" width="16" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></>,
  fingerprint: <path d="M12 4a8 8 0 0 0-8 8M12 8a4 4 0 0 0-4 4v2M12 12v4c0 2 1 3 2 4M16 12a4 4 0 0 0-4-4M20 12a8 8 0 0 0-8-8M16 12v3" />,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  check: <><circle cx="12" cy="12" r="8" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
  invoice: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  payment: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18M7 15h3" /></>,
  payroll: <><circle cx="9" cy="9" r="3" /><path d="M3 19a6 6 0 0 1 12 0M16 8h5M16 12h5" /></>,
  agent: <><rect x="5" y="8" width="14" height="11" rx="3" /><path d="M12 4v4M9 13h.01M15 13h.01" /></>,
  more: <><circle cx="6" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="18" cy="12" r="1" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
};
function Icon({ name }: { name: string }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...s}>{icons[name]}</svg>;
}

export function ProductDashboard() {
  const d = homeUi.dashboard;
  return <figure className="dash" aria-label={d.aria}><div className="dash__body">
    <aside className="dash__side" aria-hidden="true">
      <span className="dash__brand">foray</span>
      <ul>{d.nav.map(([icon, label], i) => <li key={label} className={i === 0 ? "is-active" : undefined}><Icon name={icon} />{label}</li>)}</ul>
      <div className="dash__plan">
        <span>{d.custody.label}<i className="dash__live" /></span>
        <strong>{d.custody.title}</strong>
        <small>{d.custody.count}</small>
        <span className="dash__bar"><span /></span>
      </div>
    </aside>
    <div className="dash__main">
      <div className="dash__top">
        <div><p className="dash__title">{d.title}</p><p className="dash__sub">{d.sub}</p></div>
        <span className="ui-sample-tag">{d.sample}</span>
      </div>
      <ul className="dash__stats">
        {d.stats.map(([label, value, unit, change, icon]) => <li key={label}>
          <span className="dash__stat-head">{label}<span className="dash__stat-icon"><Icon name={icon} /></span></span>
          <strong>{value}{unit && <small>{unit}</small>}</strong>
          <span className="dash__change"><Icon name="up" />{change}</span>
        </li>)}
      </ul>
      <p className="dash__h">{d.tableTitle}</p>
      <div className="dash__table" role="table" aria-label={d.tableTitle}>
        <div className="dash__row dash__row--head" role="row">{d.columns.map((c) => <span key={c} role="columnheader">{c}</span>)}<span /></div>
        {d.rows.map(([icon, name, detail, anchored, verified, status]) => <div className="dash__row" role="row" key={name}>
          <span className="dash__rec" role="cell"><span className="dash__rec-icon"><Icon name={icon} /></span><span><b>{name}</b><small>{detail}</small></span></span>
          <span role="cell"><span className="dash__pill">{anchored}</span></span>
          <span role="cell" className="dash__muted">{verified}</span>
          <span role="cell"><span className={`dash__status dash__status--${status === d.pending ? "wait" : "ok"}`}>{status}</span></span>
          <span className="dash__more" aria-hidden="true"><Icon name="more" /></span>
        </div>)}
        <p className="dash__all">{d.viewAll}<Icon name="arrow" /></p>
      </div>
    </div>
  </div></figure>;
}
