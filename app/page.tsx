import { FlowDiagram } from "@/components/FlowDiagram";
import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { HomeGrid, HomeHead, HomeSection } from "@/components/HomeSection";
import { HomeUseCases } from "@/components/HomeUseCases";
import { LedgerRules } from "@/components/LedgerRules";
import { ProductDashboard } from "@/components/ProductDashboard";
import { Accordion } from "@/components/Accordion";
import { ArrowUpRightIcon, HomeIcon, PlusIcon, tileMarks, type homeIcons } from "@/components/icons";
import { h } from "@/content/home";
import { faq } from "@/content/faq";
import { homeUi } from "@/content/ui";
import { routes, tryIt } from "@/content/nav";

export const metadata: Metadata = { title: "FORAY: business records that prove themselves" };

type IconName = keyof typeof homeIcons;
const chips: [string, IconName][] = [["chip-1", "spec"], ["chip-2", "licence"], ["chip-3", "chain"], ["chip-4", "validator"], ["chip-5", "schema"], ["chip-6", "lock"]];
const startPages = ["/companion", "/trust-model", "/proofs"];
const steps: IconName[] = ["record", "fingerprint", "anchor", "lock", "check", "diff"];
const cases: IconName[] = ["audit", "systems", "agent", "sector"];
const tilePaths = [
  "/examples/cash-sale", "/examples/depreciation", "/examples/batch-payment", "/examples/auto-loan", "/examples/energy-p-p-a",
  "/examples/fx-spot", "/examples/manufacturing", "/examples/overnight-repo", "/examples/salesforce-opportunity", "/examples/payroll", "/examples/governance-agent-activity",
  "/guides/defense-contractors", "/guides/financial-services", "/guides/manufacturing-supply-chain", "/guides/energy", "/proofs",
];
const tileRows = [tilePaths.slice(0, 5), tilePaths.slice(5, 11), tilePaths.slice(11)];

function Chip({ id, icon }: { id: string; icon: IconName }) {
  return <li><HomeIcon name={icon} />{h(id)}</li>;
}

export default function HomePage() {
  let tile = 0;
  return (
    <main id="main" className="home">
      <HomeSection id="hero" labelledBy="hero-title" variant="hero" ledger={<LedgerRules />}>
        <p className="home-pill"><PlusIcon />{h("pill")}</p>
        <h1 id="hero-title" className="home-hero-title">{h("hero-title-1")} <span className="home-boxed">{h("hero-title-2")}</span></h1>
        <p className="home-sub">{h("hero-sub")}</p>
        <div className="home-actions">
          <ButtonLink href={tryIt.url}>{homeUi.tryIt}<ArrowUpRightIcon /></ButtonLink>
          <ButtonLink href="/companion" variant="secondary">{homeUi.readCompanion}</ButtonLink>
        </div>
      </HomeSection>

      <section className="home-strip" aria-label={homeUi.marquee}>
        <div className="home-strip__row"><p>{h("strip")}</p></div>
        <div className="home-strip__row home-marquee">
          <ul className="home-marquee__track">{chips.map(([id, icon]) => <Chip key={id} id={id} icon={icon} />)}</ul>
          <ul className="home-marquee__track" aria-hidden="true">{chips.map(([id, icon]) => <Chip key={id} id={id} icon={icon} />)}</ul>
        </div>
      </section>

      <HomeSection id="problem" labelledBy="prob-title" variant="grid">
        <HomeHead label={h("prob-label")} id="prob-title" title={h("prob-title")}><p className="home-sub">{h("prob-sub")}</p></HomeHead>
        <HomeGrid columns={2}>
          {[1, 2, 3, 4].map((n) => <div className="home-cell" key={n}><h3>{h(`prob-${n}-title`)}</h3><p>{h(`prob-${n}`)}</p></div>)}
        </HomeGrid>
      </HomeSection>

      <HomeSection id="how" labelledBy="how-title" variant="grid">
        <HomeHead label={h("how-label")} id="how-title" title={h("how-title")} />
        <FlowDiagram />
        <HomeGrid columns={2}>
          {steps.map((icon, i) => <div className="home-cell" key={icon}>
            <h3><HomeIcon name={icon} />{h(`how-${i + 1}-title`)}</h3>
            <p>{h(`how-${i + 1}`)}</p>
          </div>)}
        </HomeGrid>
      </HomeSection>

      <HomeSection id="where" labelledBy="start-title" variant="grid">
        <HomeHead label={h("start-label")} id="start-title" title={h("start-title")} />
        <HomeGrid columns={3}>
          {startPages.map((href, i) => <Link className="home-cell home-link" href={href} key={href}>
            <h3>{h(`start-${i + 1}-title`)}<ArrowUpRightIcon /></h3><p>{h(`start-${i + 1}`)}</p>
          </Link>)}
        </HomeGrid>
      </HomeSection>

      <HomeSection id="who" labelledBy="who-title">
        <div className="home-wide">
          <HomeHead label={h("who-label")} id="who-title" title={h("who-title")} align="start" />
          <div className="home-showcase">
            <HomeUseCases items={cases.map((icon, i) => ({ title: h(`who-${i + 1}-title`), body: h(`who-${i + 1}`), icon: <HomeIcon name={icon} /> }))} />
            <div className="home-stage">
              <ProductDashboard />
            </div>
          </div>
        </div>
      </HomeSection>

      <HomeSection id="examples" labelledBy="ex-title">
        <div className="home-split">
          <HomeHead label={h("ex-label")} id="ex-title" title={h("ex-title")} align="start">
            <p className="home-sub">{h("ex-sub")}</p>
            <div className="home-actions home-actions--start"><ButtonLink href="/examples">{h("ex-cta")}</ButtonLink></div>
          </HomeHead>
          <nav className="home-tiles" aria-label={homeUi.examplesLabel}>
            {tileRows.map((row, r) => <div className="home-tiles__row" key={r}>
              {row.map((path) => <Link key={path} href={path} className="home-tile" aria-label={routes[path].label} title={routes[path].label}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{tileMarks[tile++ % tileMarks.length]}</svg>
              </Link>)}
            </div>)}
          </nav>
        </div>
      </HomeSection>

      <HomeSection id="why" labelledBy="why-title" variant="grid">
        <HomeHead label={h("why-label")} id="why-title" title={h("why-title")} />
        <HomeGrid columns={3}>
          {[1, 2, 3].map((n) => <div className="home-cell" key={n}><h3>{h(`why-${n}-title`)}</h3><p>{h(`why-${n}`)}</p></div>)}
        </HomeGrid>
      </HomeSection>

      <HomeSection id="proof" labelledBy="proof-title" variant="grid">
        <HomeHead label={h("proof-label")} id="proof-title" title={h("proof-title")} />
        <HomeGrid columns={3}>
          {[1, 2, 6].map((n) => <figure className="home-cell home-quote" key={n}>
            <span className="home-quote__marks">{h(`proof-${n}-by`)}</span>
            <blockquote>{h(`proof-${n}`)}</blockquote>
            <figcaption><span className="home-quote__avatar" aria-hidden="true"><svg viewBox="0 0 40 40"><circle cx="20" cy="15" r="7" /><path d="M6 38a14 14 0 0 1 28 0z" /></svg></span><span><strong>{homeUi.proofPerson.name}</strong><small>{homeUi.proofPerson.role}</small></span></figcaption>
          </figure>)}
        </HomeGrid>
      </HomeSection>

      <HomeSection id="faq" labelledBy="faq-title">
        <div className="home-faq">
          <HomeHead label={h("faq-label")} id="faq-title" title={h("faq-title")} align="start" />
          <div className="home-question"><Accordion items={faq.map((entry) => ({ question: entry.question, answer: entry.answer.map((text) => <p key={text}>{text}</p>) }))} /></div>
        </div>
      </HomeSection>

      <HomeSection id="start" labelledBy="cta-title" variant="cta" ledger={<LedgerRules />}>
        <h2 id="cta-title">{h("cta-title")}</h2>
        <p className="home-sub">{h("cta-sub")}</p>
        <div className="home-actions"><ButtonLink href={tryIt.url}>{homeUi.tryIt}<ArrowUpRightIcon /></ButtonLink></div>
      </HomeSection>
    </main>
  );
}
