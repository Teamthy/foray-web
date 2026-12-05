import { ui } from "@/content/ui";
import { groupFingerprint } from "@/content/component-logic";
import { CopyButton } from "./CopyButton";
export function Fingerprint({ value }: { value: string }) { return <div className="ui-fingerprint"><code>{groupFingerprint(value)}</code><CopyButton value={value} label={ui.copyFingerprint} /></div>; }
