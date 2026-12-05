import { ui } from "@/content/ui";
import { StatusIcon } from "./icons";
export type Status = "pending" | "committed" | "anchored" | "failed" | "match" | "no-match";
export function StatusBadge({ status }: { status: Status }) { return <span className={`ui-status ui-status--${status}`}><StatusIcon status={status} /><span>{status === "match" ? ui.match : status === "no-match" ? ui.noMatch : status}</span></span>; }
