import { ButtonLink } from "@/components/ButtonLink";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import { site } from "@/content/site";

export default function HomePage() {
  const { hero, whatWeDo, about, quote, closing } = site.home;

  return (
    <main id="main">
      <Section>
        <div className="split">
          <div className="stack">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>{hero.headline}</h1>
            <p className="lead">{hero.sub}</p>
            <p>
              <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>{" "}
              <ButtonLink href={hero.secondaryCta.href} variant="secondary">
                {hero.secondaryCta.label}
              </ButtonLink>
            </p>
          </div>
          <Placeholder label={hero.image.label} ratio={hero.image.ratio} />
        </div>
      </Section>

      <Section tone="surface" labelledBy="what-we-do">
        <div className="text-width">
          <h2 id="what-we-do">{whatWeDo.heading}</h2>
          <p className="lead">{whatWeDo.intro}</p>
        </div>
        <div className="grid grid--3">
          {whatWeDo.items.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="about-teaser">
        <div className="split">
          <Placeholder label={about.image.label} ratio={about.image.ratio} />
          <div className="stack">
            <h2 id="about-teaser">{about.heading}</h2>
            <p>{about.text}</p>
            <p>
              <ButtonLink href={about.link.href} variant="secondary">
                {about.link.label}
              </ButtonLink>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="surface" labelledBy="quote-heading">
        <h2 id="quote-heading" className="hint">
          Quote
        </h2>
        <figure className="quote text-width">
          <p className="hint">{quote.note}</p>
          <blockquote>
            <p>{quote.text}</p>
          </blockquote>
          <figcaption>{quote.attribution}</figcaption>
        </figure>
      </Section>

      <Section labelledBy="closing-heading">
        <div className="text-width stack">
          <h2 id="closing-heading">{closing.heading}</h2>
          <p className="lead">{closing.text}</p>
          <p>
            <ButtonLink href={closing.button.href}>{closing.button.label}</ButtonLink>
          </p>
        </div>
      </Section>
    </main>
  );
}
