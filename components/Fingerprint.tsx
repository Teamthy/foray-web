import { groupFingerprint } from "@/content/component-logic";
import { CopyButton } from "./CopyButton";
export function Fingerprint({ value, label }: { value: string; label: string }) { return <div className="ui-fingerprint"><code>{groupFingerprint(value)}</code><CopyButton value={value} label={label} /></div>; }
