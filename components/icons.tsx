import type { SVGProps } from "react";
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
  return <svg {...icon} {...props}><path d="M12 5v14M5 12h14" /></svg>;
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
