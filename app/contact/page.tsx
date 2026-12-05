import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.contact.title} | ${site.name}`,
};

export default function ContactPage() {
  const { title, intro, formNote, form, detailsHeading, details } = site.contact;

  return (
    <main id="main">
      <PageIntro title={title} intro={intro} />

      <Section>
        <div className="split split--top">
          <div>
            <p className="note" role="note">
              {formNote}
            </p>
            {/* Not wired to anything. No action, and the button is disabled, so nothing is sent. */}
            <form aria-label="Contact form (not connected)">
              <div className="field">
                <label htmlFor="name">{form.name}</label>
                <input id="name" name="name" type="text" autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="email">{form.email}</label>
                <input id="email" name="email" type="email" autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="message">{form.message}</label>
                <textarea id="message" name="message" rows={6} />
              </div>
              <button type="submit" className="button" disabled>
                {form.submit}
              </button>
            </form>
          </div>

          <div>
            <h2>{detailsHeading}</h2>
            <dl>
              {details.map((d) => (
                <div key={d.label} className="detail">
                  <dt className="hint">{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
    </main>
  );
}
