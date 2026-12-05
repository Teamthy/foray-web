type PageIntroProps = {
  title: string;
  intro: string;
};

/** The one h1 for a page, with a short intro under it. */
export function PageIntro({ title, intro }: PageIntroProps) {
  return (
    <div className="section section--surface">
      <div className="container text-width">
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
      </div>
    </div>
  );
}
