import type { ReactNode, SVGProps } from "react";
export function StatusIcon({ status, ...props }: { status: "pending" | "committed" | "anchored" | "failed" | "match" | "no-match" } & SVGProps<SVGSVGElement>) {
  return <svg className="ui-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}>
    {status === "pending" && <><circle cx="10" cy="10" r="7" /><path d="M10 6v4l3 2" /></>}
    {(status === "committed" || status === "match") && <><circle cx="10" cy="10" r="7" /><path d="m6 10 3 3 5-6" /></>}
    {status === "anchored" && <><path d="M10 3v11M6 7h8M3 11a7 7 0 0 0 14 0" /><circle cx="10" cy="3" r="1" /></>}
    {(status === "failed" || status === "no-match") && <><circle cx="10" cy="10" r="7" /><path d="m7 7 6 6m0-6-6 6" /></>}
  </svg>;
}

export function ChevronIcon(props: SVGProps<SVGSVGElement>) {
  return <svg className="ui-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}><path d="m5 7 5 5 5-5" /></svg>;
}

export function FlowArrowIcon(props: SVGProps<SVGSVGElement>) {
  return <svg className="ui-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" {...props}><path d="M10 3v13m-5-5 5 5 5-5" /></svg>;
}

const icon = { className: "ui-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export function ArrowUpRightIcon(props: SVGProps<SVGSVGElement>) {
  return <svg {...icon} {...props}><path d="M7 17 17 7M8 7h9v9" /></svg>;
}
export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return <svg {...icon} strokeWidth={2.25} {...props}><path d="M12 5v14M5 12h14" /></svg>;
}
export function FragmentsIcon(props: SVGProps<SVGSVGElement>) {
  return <svg {...icon} {...props}><rect x="3" y="4" width="7" height="7" rx="1" /><rect x="14" y="4" width="7" height="7" rx="1" /><rect x="8.5" y="14" width="7" height="6" rx="1" /></svg>;
}
export function RevisedIcon(props: SVGProps<SVGSVGElement>) {
  return <svg {...icon} {...props}><path d="M4 20h4L19 9a2.1 2.1 0 0 0-3-3L5 17z" /><path d="m14 7 3 3" /></svg>;
}
export function ClockIcon(props: SVGProps<SVGSVGElement>) {
  return <svg {...icon} {...props}><circle cx="12" cy="12" r="8" /><path d="M12 7v5l3 2" /></svg>;
}
export function PrivacyIcon(props: SVGProps<SVGSVGElement>) {
  return <svg {...icon} {...props}><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" /><path d="M9.5 12l2 2 3.5-4" /></svg>;
}

// Home page line icons, 24 by 24.
export const homeIcons = {
  record: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  fingerprint: <><path d="M7 11a5 5 0 0 1 10 0v2" /><path d="M10 11a2 2 0 0 1 4 0v3a6 6 0 0 1-2 4" /><path d="M4 10a8 8 0 0 1 16 0v3" /><path d="M12 11v4" /></>,
  anchor: <><circle cx="12" cy="5" r="2" /><path d="M12 7v14M8 11h8M5 14a7 7 0 0 0 14 0" /></>,
  lock: <><rect x="5" y="10" width="14" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  check: <><circle cx="12" cy="12" r="8" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  diff: <><path d="M4 7h10M4 12h16M4 17h7" /><path d="m16 15 4 4m0-4-4 4" /></>,
  audit: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5M8.5 11l2 2 3-3.5" /></>,
  systems: <><rect x="3" y="4" width="7" height="7" rx="1" /><rect x="14" y="13" width="7" height="7" rx="1" /><path d="M10 7.5h4.5v5.5" /></>,
  agent: <><rect x="5" y="8" width="14" height="11" rx="2" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16h5" /></>,
  sector: <><path d="M4 20V9l5 3V9l5 3V5h6v15z" /><path d="M8 16h1M12 16h1M16 16h1" /></>,
  spec: <><path d="M6 3h9l3 3v15H6z" /><path d="M15 3v3h3M9 11h6M9 15h6" /></>,
  licence: <><circle cx="12" cy="12" r="8" /><path d="M14.5 9.5a3.5 3.5 0 1 0 0 5" /></>,
  chain: <><rect x="3" y="9" width="8" height="6" rx="3" /><rect x="13" y="9" width="8" height="6" rx="3" /><path d="M10 12h4" /></>,
  validator: <><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  schema: <><path d="M8 4H6v16h2M16 4h2v16h-2" /><path d="M10 9h4M10 15h4" /></>,
} as const;

export function HomeIcon({ name, ...props }: { name: keyof typeof homeIcons } & SVGProps<SVGSVGElement>) {
  return <svg {...icon} {...props}>{homeIcons[name]}</svg>;
}

// One line icon per worked example, keyed by route. Drawn here, not copied from anywhere.
export const exampleIcons: Readonly<Record<string, ReactNode>> = {
  // Banknote
  "/examples/cash-sale": <><rect x="3" y="7" width="18" height="10" rx="1" /><circle cx="12" cy="12" r="2.5" /><path d="M6 10v.01M18 14v.01" /></>,
  // Falling bars
  "/examples/depreciation": <><path d="M5 5v4M5 9h3v10H5zM11 9h3v10h-3zM17 13h3v6h-3zM4 20h17" /><path d="M4 5l5 3 4-1 6 5" /></>,
  // One payment split across two invoices
  "/examples/batch-payment": <><circle cx="5" cy="12" r="2" /><path d="M7 12h4l5-5M11 12l5 5" /><rect x="16" y="4" width="5" height="5" rx="1" /><rect x="16" y="15" width="5" height="5" rx="1" /></>,
  // Car
  "/examples/auto-loan": <><path d="M4 16v-3l2-5h12l2 5v3zM4 16v2M20 16v2M4 13h16" /><circle cx="8" cy="15.5" r=".5" /><circle cx="16" cy="15.5" r=".5" /></>,
  // Sun
  "/examples/energy-p-p-a": <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></>,
  // Two currencies, two directions
  "/examples/fx-spot": <><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" /></>,
  // Factory
  "/examples/manufacturing": <><path d="M3 20V10l6 4v-4l6 4V5h3v15zM7 20v-3M11 20v-3M15 20v-3" /></>,
  // Overnight: a moon
  "/examples/overnight-repo": <><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /><path d="M16 4v3M14.5 5.5h3" /></>,
  // Sales funnel
  "/examples/salesforce-opportunity": <><path d="M4 5h16l-6 7v6l-4 2v-8z" /></>,
  // Person and coin
  "/examples/payroll": <><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><circle cx="18" cy="15" r="3" /><path d="M18 14v2" /></>,
  // Shield with a tick: policy checked
  "/examples/governance-agent-activity": <><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z" /><path d="M9 12l2 2 4-4" /></>,
};
