import { StatusIcon } from "./icons";
export type Status = "pending" | "committed" | "anchored" | "failed";
export function StatusBadge({ status }: { status: Status }) { return <span className={`ui-status ui-status--${status}`}><StatusIcon status={status} /><span>{status}</span></span>; }
