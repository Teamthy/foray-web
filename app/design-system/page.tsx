import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { ButtonLink } from "@/components/ButtonLink";
import { site } from "@/content/site";
import "./design-system.css";

export const metadata: Metadata = {
  title: `${site.designSystem.title} | ${site.name}`,
};

const colours = [
  "--color-bg",
  "--color-surface",
  "--color-text",
  "--color-muted",
  "--color-accent",
  "--color-on-accent",
  "--color-border",
];

const steps = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl"];
const spaces = [1, 2, 3, 4, 5, 6, 7, 8];

export default function DesignSystemPage() {
  const ds = site.designSystem;

  return (
    <main id="main">
      <PageIntro title={ds.title} intro={ds.intro} />

      <Section labelledBy="ds-colour">
        <h2 id="ds-colour">{ds.colour.heading}</h2>
        <p className="hint">{ds.colour.intro}</p>
        <ul className="ds-swatches">
          {colours.map((token) => (
            <li key={token} className="ds-swatch">
              <span
                className="ds-swatch__chip"
                style={{ background: `var(${token})` }}
                aria-hidden="true"
              />
              <span>
                <code>{token}</code>
                <br />
                <span className="hint">{ds.colour.hexNote}</span>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" labelledBy="ds-type">
        <h2 id="ds-type">{ds.type.heading}</h2>
        <p className="hint">{ds.type.intro}</p>
        <div className="grid ds-type-pair">
          <div className="card">
            <p className="hint">{ds.type.displayLabel}</p>
            <p className="ds-display">{ds.type.sample}</p>
          </div>
          <div className="card">
            <p className="hint">{ds.type.bodyLabel}</p>
            <p>{ds.type.sample}</p>
          </div>
        </div>
        <h3>{ds.type.scaleLabel}</h3>
        <ul className="ds-scale">
          {steps.map((step) => (
            <li key={step}>
              <code className="hint">--text-{step}</code>
              <span style={{ fontSize: `var(--text-${step})` }}>{ds.type.scaleSample}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="ds-spacing">
        <h2 id="ds-spacing">{ds.spacing.heading}</h2>
        <p className="hint">{ds.spacing.intro}</p>
        <ul className="ds-spaces">
          {spaces.map((n) => (
            <li key={n}>
              <code className="hint">--space-{n}</code>
              <span className="ds-space__bar" style={{ width: `var(--space-${n})` }} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface" labelledBy="ds-shape">
        <h2 id="ds-shape">{ds.shape.heading}</h2>
        <p className="hint">{ds.shape.intro}</p>
        <div className="grid grid--3">
          <div>
            <div className="ds-shape ds-shape--radius" />
            <p className="hint">{ds.shape.radiusLabel}</p>
          </div>
          <div>
            <div className="ds-shape ds-shape--border" />
            <p className="hint">{ds.shape.borderLabel}</p>
          </div>
          <div>
            <div className="ds-shape ds-shape--dash" />
            <p className="hint">{ds.shape.dashLabel}</p>
          </div>
        </div>
      </Section>

      <Section labelledBy="ds-components">
        <h2 id="ds-components">{ds.components.heading}</h2>
        <p className="hint">{ds.components.intro}</p>
        <div className="stack">
          <p>
            <ButtonLink href="/design-system">{ds.components.primary}</ButtonLink>
            <ButtonLink href="/design-system" variant="secondary">
              {ds.components.secondary}
            </ButtonLink>
          </p>
          <div className="card text-width">
            <h3>{ds.components.cardTitle}</h3>
            <p>{ds.components.cardText}</p>
          </div>
          <div className="field text-width">
            <label htmlFor="ds-field">{ds.components.fieldLabel}</label>
            <input id="ds-field" type="text" />
          </div>
        </div>
      </Section>

      <Section tone="surface" labelledBy="ds-voice">
        <h2 id="ds-voice">{ds.voice.heading}</h2>
        <p className="hint">{ds.voice.intro}</p>
        <div className="note text-width">
          <p>{ds.voice.sounds}</p>
          <p>{ds.voice.never}</p>
          <p>{ds.voice.words}</p>
          <p className="hint">{ds.voice.note}</p>
        </div>
      </Section>

      <Section labelledBy="ds-imagery">
        <h2 id="ds-imagery">{ds.imagery.heading}</h2>
        <p className="hint">{ds.imagery.intro}</p>
        <div className="split split--top">
          <div>
            <h3>{ds.imagery.rulesHeading}</h3>
            <ul>
              {ds.imagery.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{ds.imagery.neversHeading}</h3>
            <ul>
              {ds.imagery.nevers.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </main>
  );
}
