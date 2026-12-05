import { ui } from "@/content/ui";
import { CopyButton } from "./CopyButton";
import { Tabs } from "./Tabs";
type CodeSample = { language: string; code: string };
export function CodeBlock({ samples, label = ui.codeExamples }: { samples: readonly CodeSample[]; label?: string }) {
  const content = (sample: CodeSample) => <div className="ui-code-inner"><CopyButton value={sample.code} label={ui.copyCode} /><pre><code>{sample.code}</code></pre></div>;
  return <div className="ui-code-block">{samples.length > 1 ? <Tabs label={label} tabs={samples.map((sample) => ({ label: sample.language, content: content(sample) }))} /> : samples[0] ? content(samples[0]) : null}</div>;
}
