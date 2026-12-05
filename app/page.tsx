import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { HomeSection } from "@/components/HomeSection";
import { LedgerRules } from "@/components/LedgerRules";
import { ProductPanel } from "@/components/ProductPanel";
import { Accordion } from "@/components/Accordion";
import { TextLink } from "@/components/TextLink";
import { h } from "@/content/home";
import { faq, faqApproved, faqEnabled } from "@/content/faq";
import { homeUi } from "@/content/ui";
import { tryIt } from "@/content/nav";

export const metadata: Metadata = { title: "FORAY: tamper-evident transaction evidence" };

const problems = ["p1", "p2", "p3", "p4"];
const diagram = ["d1", "d2", "d3", "d4", "d5"];

export default function HomePage() {
  return (
    <main id="main">
      <HomeSection id="hero" labelledBy="hero-title" ledger={<LedgerRules />}>
        <p className="eyebrow">{h("eyebrow")}</p>
        <h1 id="hero-title">{h("hero-title")}</h1>
        <div className="stack home-lead">
          <p className="lead">{h("hero-1")}</p>
          <p>{h("hero-2")}</p>
          <p>{h("hero-3")}</p>
          <p>{h("hero-try")}</p>
        </div>
        <div className="home-actions">
          <ButtonLink href="/companion">{homeUi.readCompanion}</ButtonLink>
          <ButtonLink href={tryIt.url} variant="secondary">{homeUi.tryIt}</ButtonLink>
        </div>
      </HomeSection>

      <HomeSection id="problem" labelledBy="problem-title" band>
        <div><p className="eyebrow">{h("problem-label")}</p><h2 id="problem-title">{h("problem-title")}</h2></div>
        <p className="lead home-lead">{h("problem-lead")}</p>
        <div className="home-points">
          {problems.map((id) => <div key={id}><h3>{h(`${id}-title`)}</h3><p>{h(id)}</p></div>)}
        </div>
      </HomeSection>

      <HomeSection id="solution" labelledBy="solution-title">
        <div><p className="eyebrow">{h("solution-label")}</p><h2 id="solution-title">{h("solution-title")}</h2></div>
        <p className="lead home-lead">{h("solution")}</p>
        <ol className="home-diagram">
          {diagram.map((id) => <li key={id}><strong>{h(id)}</strong><span>{h(`${id}s`)}</span></li>)}
          <li><strong>{h("d6")}</strong><span>{h("d6s")}</span></li>
        </ol>
        <div><p className="eyebrow">{h("start-label")}</p><h3>{h("start-title")}</h3><p className="home-lead">{h("start")}</p></div>
      </HomeSection>

      <HomeSection id="protocol" labelledBy="protocol-title" band>
        <h2 id="protocol-title">{h("protocol-title")}</h2>
        <p className="home-lead">{h("protocol-1")}</p>
        <p className="lead">{h("require")}</p>
        <div><h3>{h("demand-title")}</h3><p className="home-lead">{h("demand")}</p></div>
      </HomeSection>

      <HomeSection id="anchor" labelledBy="anchor-title">
        <h2 id="anchor-title">{h("anchor-title")}</h2>
        <p className="lead home-lead">{h("anchor-1")}</p>
        <p className="home-lead">{h("anchor-2")}</p>
        <p className="home-lead">{h("anchor-3")}</p>
      </HomeSection>

      <HomeSection id="kaspa" labelledBy="kaspa-title" band>
        <h2 id="kaspa-title">{h("kaspa-title")}</h2>
        <p className="home-lead">{h("kaspa-1")}</p>
        <p className="home-lead">{h("kaspa-2")}</p>
      </HomeSection>

      <HomeSection id="who" labelledBy="who-title">
        <div><p className="eyebrow">{h("who-label")}</p><h2 id="who-title">{h("who-title")}</h2></div>
        <div className="home-who">
          <ol>
            {["who-1", "who-2", "who-3"].map((id, i) => <li key={id}><h3>{homeUi.who[i]}</h3><p>{h(id)}</p></li>)}
          </ol>
          <ProductPanel only={[0]} />
        </div>
      </HomeSection>

      <HomeSection id="real" labelledBy="real-title" band>
        <div><p className="eyebrow">{h("real-label")}</p><h2 id="real-title">{h("real-title")}</h2></div>
        <p className="home-lead">{h("real")}</p>
        <p><TextLink href="/proofs">{h("real-link")}</TextLink></p>
      </HomeSection>

      {faqEnabled ? (
        <HomeSection id="faq" labelledBy="faq-title">
          <div className="home-faq">
            <h2 id="faq-title">{homeUi.faqTitle}</h2>
            {!faqApproved ? <p className="home-faq__note">{homeUi.faqNote}</p> : null}
            <Accordion items={faq.map((entry) => ({ question: entry.question, answer: entry.answer.map((text) => <p key={text}>{text}</p>) }))} />
          </div>
        </HomeSection>
      ) : null}

      <HomeSection id="start" labelledBy="start-cta" ledger={<LedgerRules />}>
        <h2 id="start-cta">{h("start-title")}</h2>
        <p className="home-lead">{h("hero-try")}</p>
        <div className="home-actions">
          <ButtonLink href={tryIt.url}>{homeUi.tryIt}</ButtonLink>
          <ButtonLink href="/companion" variant="secondary">{homeUi.readCompanion}</ButtonLink>
        </div>
      </HomeSection>
    </main>
  );
}
