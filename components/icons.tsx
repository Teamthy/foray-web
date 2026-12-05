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

// Filled geometric marks for the example tiles. Decoration only.
export const tileMarks: readonly ReactNode[] = [
  <><circle cx="9" cy="12" r="5" /><circle cx="17" cy="12" r="3" /></>,
  <><path d="M4 4h16v6H10v10H4z" /></>,
  <><path d="M4 4h7v7H4zM13 13h7v7h-7z" /><path d="M13 4h7v7h-7z" opacity=".45" /></>,
  <><path d="M12 3a9 9 0 1 0 0 18V3z" /><path d="M14 7h3v10h-3z" /></>,
  <><path d="M5 4h6v16H5zM13 4a8 8 0 0 1 0 16z" /></>,
  <><path d="M12 2 4 7v10l8 5 8-5V7z" opacity=".5" /><path d="M12 7 8 9.5v5L12 17l4-2.5v-5z" /></>,
  <><path d="M4 12a8 8 0 0 1 16 0z" /><path d="M8 14h8v6H8z" /></>,
  <><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></>,
  <><path d="M5 5h5l2 4 2-4h5l-4 7 4 7h-5l-2-4-2 4H5l4-7z" /></>,
  <><path d="M3 14h6v6H3zM9 8h6v6H9zM15 14h6v6h-6z" /></>,
  <><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" stroke="currentColor" strokeWidth="2.5" /></>,
  <><path d="M6 4h3v16H6zM11 4h7a4 4 0 0 1 0 8h-7z" /></>,
  <><circle cx="12" cy="12" r="8" /><path d="M12 4v16" stroke="var(--surface)" strokeWidth="2" /></>,
  <><path d="M4 20 12 4l8 16z" opacity=".5" /><path d="M8 20l4-8 4 8z" /></>,
  <><path d="M4 9a5 5 0 0 1 10 0v11h-4V9a1 1 0 0 0-2 0v11H4z" /><circle cx="18" cy="17" r="3" /></>,
  <><path d="M12 4a8 8 0 1 0 8 8h-8z" /></>,
];
