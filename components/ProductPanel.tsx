import type { ReactNode } from "react";
import { productPanel as content } from "@/content/product-panel";
import { Tabs } from "./Tabs";
import { CodeBlock } from "./CodeBlock";
import { Table } from "./Table";
import { RecordCheck } from "./RecordCheck";
import { FlowArrowIcon } from "./icons";

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="ui-product-panel"><header className="ui-product-header"><h3>{title}</h3><span className="ui-sample-tag">{content.sample}</span></header><div className="ui-product-body">{children}</div></section>;
}
export function ProductPanel({ only }: { only?: readonly number[] } = {}) {
  const systems = content.systems;
  const all = [
    { label: content.tabLabels[0], content: <Panel title={content.titles[0]}><RecordCheck sample={content.sampleRecord} /></Panel> },
    { label: content.tabLabels[1], content: <Panel title={content.titles[1]}><div className="ui-systems">{systems.slice(0, 2).map((system) => <div key={system.label}><p>{system.label}</p><CodeBlock samples={[{ language: system.label, code: system.value }]} /></div>)}</div><div className="ui-flow" aria-hidden="true"><FlowArrowIcon /><FlowArrowIcon /></div><p>{systems[2].label}</p><CodeBlock samples={[{ language: systems[2].label, code: systems[2].value }]} /></Panel> },
    { label: content.tabLabels[2], content: <Panel title={content.titles[2]}><Table caption={content.tableCaption} headers={content.headers} rows={content.entries} /></Panel> },
  ];
  const shown = only ? all.filter((_, index) => only.includes(index)) : all;
  return shown.length === 1 ? shown[0].content : <Tabs label={content.label} tabs={shown} />;
}
