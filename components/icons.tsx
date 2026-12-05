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
