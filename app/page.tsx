import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { HomeGrid, HomeHead, HomeSection } from "@/components/HomeSection";
import { LedgerRules } from "@/components/LedgerRules";
import { ProductPanel } from "@/components/ProductPanel";
import { Accordion } from "@/components/Accordion";
import { ArrowUpRightIcon, ClockIcon, FragmentsIcon, PlusIcon, PrivacyIcon, RevisedIcon } from "@/components/icons";
import { h } from "@/content/home";
import { faq, faqApproved, faqEnabled } from "@/content/faq";
import { homeUi } from "@/content/ui";
import { routes, tryIt } from "@/content/nav";

export const metadata: Metadata = { title: "FORAY: tamper-evident transaction evidence" };

const problems = [
  { id: "p1", icon: <FragmentsIcon /> },
  { id: "p2", icon: <RevisedIcon /> },
  { id: "p3", icon: <ClockIcon /> },
  { id: "p4", icon: <PrivacyIcon /> },
];
const diagram = ["d1", "d2", "d3", "d4", "d5", "d6"];
const startLinks = ["/companion", "/trust-model", "/proofs", "/guides", "/about"];

// The headline is one sentence. The last clause sits in a dashed box, as a visual accent only.
function HeroTitle() {
  const title = h("hero-title");
  const cut = title.indexOf("—");
  return <h1 id="hero-title" className="home-hero-title">{title.slice(0, cut)}<span className="home-boxed">{title.slice(cut)}</span></h1>;
}

export default function HomePage() {
  return (
    <main id="main" className="home">
      <HomeSection id="hero" labelledBy="hero-title" variant="hero" ledger={<LedgerRules />}>
        <p className="home-pill"><PlusIcon />{h("eyebrow")}</p>
        <HeroTitle />
        <p className="home-sub">{h("hero-1")}</p>
        <div className="home-actions">
          <ButtonLink href="/companion">{homeUi.readCompanion}<ArrowUpRightIcon /></ButtonLink>
          <ButtonLink href={tryIt.url} variant="secondary">{homeUi.tryIt}</ButtonLink>
        </div>
      </HomeSection>

      <div className="home-strip"><div className="container home-strip__inner">
        <p className="home-sub">{h("hero-2")}</p>
        <p className="home-sub">{h("hero-3")}</p>
        <ul className="home-strip__links">
          {startLinks.map((path) => <li key={path}><Link href={path}>{routes[path].label}</Link></li>)}
        </ul>
      </div></div>

      <HomeSection id="problem" labelledBy="problem-title">
        <HomeHead label={h("problem-label")} id="problem-title" title={h("problem-title")}><p className="home-sub">{h("problem-lead")}</p></HomeHead>
        <HomeGrid columns={2}>
          {problems.map(({ id, icon }) => <div className="home-cell" key={id}><h3>{icon}{h(`${id}-title`)}</h3><p>{h(id)}</p></div>)}
        </HomeGrid>
      </HomeSection>

      <HomeSection id="solution" labelledBy="solution-title">
        <HomeHead label={h("solution-label")} id="solution-title" title={h("solution-title")}><p className="home-sub">{h("solution")}</p></HomeHead>
        <HomeGrid columns={3}>
          {diagram.map((id, index) => <div className={`home-cell${id === "d6" ? " home-cell--dashed" : ""}`} key={id}>
            <span className="home-step" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{h(id)}</h3><p>{h(`${id}s`)}</p>
          </div>)}
        </HomeGrid>
        <HomeHead label={h("start-label")} id="start-title" title={h("start-title")}><p className="home-sub">{h("start")}</p></HomeHead>
      </HomeSection>

      <HomeSection id="protocol" labelledBy="protocol-title">
        <div className="home-split">
          <HomeHead id="protocol-title" title={h("protocol-title")} align="start"><div className="home-copy"><p>{h("protocol-1")}</p></div></HomeHead>
          <div className="home-panel">
            <h3>{h("require")}</h3>
            <h3>{h("demand-title")}</h3>
            <p>{h("demand")}</p>
          </div>
        </div>
      </HomeSection>

      <HomeSection id="anchor" labelledBy="anchor-title">
        <HomeHead id="anchor-title" title={h("anchor-title")} />
        <HomeGrid columns={3}>
          {["anchor-1", "anchor-2", "anchor-3"].map((id) => <div className="home-cell" key={id}><p>{h(id)}</p></div>)}
        </HomeGrid>
      </HomeSection>

      <HomeSection id="kaspa" labelledBy="kaspa-title">
        <div className="home-split">
          <HomeHead id="kaspa-title" title={h("kaspa-title")} align="start"><div className="home-copy"><p>{h("kaspa-1")}</p></div></HomeHead>
          <div className="home-panel"><p>{h("kaspa-2")}</p></div>
        </div>
      </HomeSection>

      <HomeSection id="who" labelledBy="who-title">
        <HomeHead label={h("who-label")} id="who-title" title={h("who-title")} />
        <div className="home-showcase">
          <ol className="home-audiences">
            {["who-1", "who-2", "who-3"].map((id, i) => <li key={id}><h3>{homeUi.who[i]}</h3><p>{h(id)}</p></li>)}
          </ol>
          <ProductPanel only={[0]} />
        </div>
      </HomeSection>

      <HomeSection id="real" labelledBy="real-title">
        <HomeHead label={h("real-label")} id="real-title" title={h("real-title")}><p className="home-sub">{h("real")}</p></HomeHead>
        <div className="home-actions"><ButtonLink href="/proofs">{h("real-link")}</ButtonLink></div>
      </HomeSection>

      {faqEnabled ? (
        <HomeSection id="faq" labelledBy="faq-title">
          <div className="home-faq">
            <HomeHead id="faq-title" title={homeUi.faqTitle} align="start">{!faqApproved ? <p className="home-faq__note">{homeUi.faqNote}</p> : null}</HomeHead>
            <div className="home-question"><Accordion items={faq.map((entry) => ({ question: entry.question, answer: entry.answer.map((text) => <p key={text}>{text}</p>) }))} /></div>
          </div>
        </HomeSection>
      ) : null}

      <HomeSection id="start" labelledBy="start-cta" variant="cta" ledger={<LedgerRules />}>
        <h2 id="start-cta">{homeUi.tryIt}</h2>
        <p className="home-sub">{h("hero-try")}</p>
        <div className="home-actions"><ButtonLink href={tryIt.url}>{homeUi.tryIt}<ArrowUpRightIcon /></ButtonLink></div>
      </HomeSection>
    </main>
  );
}
