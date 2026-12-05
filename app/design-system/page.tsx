import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ui } from "@/content/ui";
import { designSystem as ds } from "@/content/design-system";
import { Button } from "@/components/Button";
import { TextLink } from "@/components/TextLink";
import { Card } from "@/components/Card";
import { CodeBlock } from "@/components/CodeBlock";
import { InlineCode } from "@/components/InlineCode";
import { Callout } from "@/components/Callout";
import { Table } from "@/components/Table";
import { Fingerprint } from "@/components/Fingerprint";
import { StatusBadge } from "@/components/StatusBadge";
import { Tabs } from "@/components/Tabs";
import { TableOfContents } from "@/components/TableOfContents";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Frame } from "@/components/Frame";
import { LedgerRules } from "@/components/LedgerRules";
import { FooterWordmark } from "@/components/FooterWordmark";
import { ProductPanel } from "@/components/ProductPanel";
import { Accordion } from "@/components/Accordion";
import { CopyButton } from "@/components/CopyButton";

export const metadata: Metadata = { title: ds.title, robots: { index: false, follow: false } };
type State = (typeof ds.states)[number];
const interactive = ds.states.slice(0, 4) as readonly Exclude<State, "disabled">[];
function preview(state: State): "hover" | "focus" | "active" | undefined { return state === "hover" || state === "focus" || state === "active" ? state : undefined; }
function Example({ label, children }: { label: string; children: ReactNode }) { return <div className="ds-example"><span>{label}</span>{children}</div>; }
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) { return <section className="ds-library-section" aria-labelledby={id}><h2 id={id}>{title}</h2>{children}</section>; }

export default function DesignSystemPage() {
  const toc = [{ id: "button", label: ds.sections.button }, { id: "card", label: ds.sections.card }];
  return <main id="main" className="container ds-library">
    <h1>{ds.title}</h1><p>{ds.intro}</p>
    <Section id="button" title={ds.sections.button}><div className="ds-examples">{(["primary", "secondary"] as const).flatMap((variant) => ds.states.map((state) => <Example key={`${variant}-${state}`} label={`${variant} / ${state}`}><Button variant={variant} disabled={state === "disabled"} preview={preview(state)}>{ds.button}</Button></Example>))}</div></Section>
    <Section id="link" title={ds.sections.link}><div className="ds-examples">{interactive.map((state) => <Example key={state} label={state}><TextLink href="/" preview={preview(state)}>{ds.link}</TextLink></Example>)}<Example label={ds.inlineLabel}><TextLink href="/" inline>{ds.link}</TextLink></Example></div></Section>
    <Section id="card" title={ds.sections.card}><div className="ds-examples"><Example label={ds.defaultLabel}><Card>{ds.card}</Card></Example>{(["default", "hover", "focus"] as const).map((state) => <Example key={state} label={`${ds.linkCardLabel} / ${state}`}><Card href="/" preview={state === "default" ? undefined : state}>{ds.card}</Card></Example>)}</div></Section>
    <Section id="code" title={ds.sections.code}><p>{ds.sample}</p><div className="ds-examples"><CodeBlock samples={ds.codeSamples.slice(0, 1)} /><CodeBlock samples={ds.codeSamples} /></div></Section>
    <Section id="inline-code" title={ds.sections.inlineCode}><InlineCode>{ds.inlineCode}</InlineCode></Section>
    <Section id="callout" title={ds.sections.callout}><div className="ds-examples"><Callout>{ds.note}</Callout><Callout variant="caution">{ds.caution}</Callout></div></Section>
    <Section id="table" title={ds.sections.table}><Table caption={ds.tableCaption} headers={ds.tableHeaders} rows={ds.tableRows} /></Section>
    <Section id="fingerprint" title={ds.sections.fingerprint}><p>{ds.sample}</p><Fingerprint value={ds.fingerprint} label={ui.copyFingerprint} /></Section>
    <Section id="status" title={ds.sections.status}><p>{ds.sample}</p><div className="ds-examples">{(["pending", "committed", "anchored", "failed"] as const).map((status) => <StatusBadge key={status} status={status} />)}</div></Section>
    <Section id="tabs" title={ds.sections.tabs}><div className="ds-examples">{interactive.map((state) => <Example key={state} label={state}><Tabs label={ds.sections.tabs} tabs={ds.tabs} preview={preview(state)} /></Example>)}</div></Section>
    <Section id="contents" title={ds.sections.contents}><div className="ds-examples">{interactive.map((state) => <Example key={state} label={state}><TableOfContents items={toc} label={ds.tocLabel} preview={preview(state)} /></Example>)}</div></Section>
    <Section id="theme" title={ds.sections.theme}><div className="ds-examples">{interactive.map((state) => <Example key={state} label={state}><ThemeSwitch preview={preview(state)} /></Example>)}</div></Section>
    <Section id="breadcrumb" title={ds.sections.breadcrumb}><div className="ds-examples">{interactive.map((state) => <Example key={state} label={state}><Breadcrumb path="/docs/client-credentials" preview={preview(state)} /></Example>)}</div></Section>
    <Section id="frame" title={ds.sections.frame}><div className="ds-decoration"><Frame variant="edges" /><Frame variant="separator" /></div></Section>
    <Section id="ledger" title={ds.sections.ledger}><div className="ds-decoration"><LedgerRules /></div></Section>
    <Section id="wordmark" title={ds.sections.wordmark}><div className="ds-decoration"><FooterWordmark /></div></Section>
    <Section id="accordion" title={ds.sections.accordion}><Accordion items={ds.accordionItems} /></Section>
    <Section id="product" title={ds.sections.product}><ProductPanel /></Section>
    <Section id="copy" title={ds.sections.copy}><div className="ds-examples">{ds.states.map((state) => <Example key={state} label={state}><CopyButton value={ds.inlineCode} label={ds.copySampleLabel} disabled={state === "disabled"} preview={preview(state)} /></Example>)}</div></Section>
  </main>;
}
