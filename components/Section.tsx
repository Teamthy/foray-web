type SectionProps = {
  children: React.ReactNode;
  /** Use "surface" for a tinted band. */
  tone?: "plain" | "surface";
  /** Pass an id of a heading inside to label the section for screen readers. */
  labelledBy?: string;
};

export function Section({ children, tone = "plain", labelledBy }: SectionProps) {
  const className = tone === "surface" ? "section section--surface" : "section";
  return (
    <section className={className} aria-labelledby={labelledBy}>
      <div className="container">{children}</div>
    </section>
  );
}
