import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.about.title} | ${site.name}`,
};

export default function AboutPage() {
  const { title, intro, story, values, team } = site.about;

  return (
    <>
      <PageIntro title={title} intro={intro} />

      <Section labelledBy="story-heading">
        <div className="split">
          <div className="stack">
            <h2 id="story-heading">{story.heading}</h2>
            {story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Placeholder label={story.image.label} ratio={story.image.ratio} />
        </div>
      </Section>

      <Section tone="surface" labelledBy="values-heading">
        <h2 id="values-heading">{values.heading}</h2>
        <div className="grid grid--3">
          {values.items.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section labelledBy="team-heading">
        <div className="text-width">
          <h2 id="team-heading">{team.heading}</h2>
          <p className="lead">{team.intro}</p>
        </div>
        <div className="grid grid--3">
          {team.members.map((m, i) => (
            <article key={i}>
              <Placeholder label={m.image.label} ratio={m.image.ratio} />
              <h3 className="team-name">{m.name}</h3>
              <p className="hint">{m.role}</p>
              <p>{m.bio}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
