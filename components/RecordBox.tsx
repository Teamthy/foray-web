import { CopyButton } from "./CopyButton";
import { ui } from "@/content/ui";

// A record shown in a small text box. Drag the corner to see more of it.
export function RecordBox({ text, label }: { text: string; label: string }) {
  return <div className="ui-record">
    <div className="ui-record__bar"><span>{label}</span><CopyButton value={text} label={ui.copyCode} /></div>
    <textarea className="ui-record__text" readOnly spellCheck={false} aria-label={label} rows={5} defaultValue={text} />
    <p className="ui-record__hint">{ui.recordResize}</p>
  </div>;
}
