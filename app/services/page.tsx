import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.services.title} | ${site.name}`,
};

export default function ServicesPage() {
  const { title, intro, items, process, faq } = site.services;

  return (
    <main id="main">
      <PageIntro title={title} intro={intro} />

      <Section labelledBy="services-list">
        <h2 id="services-list" className="hint">
          What we offer
        </h2>
        <div className="grid grid--3">
          {items.map((s, i) => (
            <article className="card" key={i}>
              <h3>{s.name}</h3>
              <p>{s.what}</p>
              <p className="price">{s.price}</p>
              <p>
                <ButtonLink href={site.cta.href} variant="secondary">
                  {site.cta.label}
                </ButtonLink>
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="surface" labelledBy="process-heading">
        <h2 id="process-heading">{process.heading}</h2>
        <ol className="steps text-width">
          {process.steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <br />
              {step.text}
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="faq-heading">
        <h2 id="faq-heading">{faq.heading}</h2>
        <div className="faq text-width">
          {faq.items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>
    </main>
  );
}
