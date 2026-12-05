// Temporary. Replaced by the real templates in T-08. Delete this file then.
import type { Template } from "@/content/nav";
import { loadPage } from "@/content/loader";

type StubPageProps = { title: string; template: Template; routePath: string };

export function StubPage({ title, template, routePath }: StubPageProps) {
  const body = loadPage(routePath).find((item) => item.id === "body");
  return (
    <main id="main" className="stub container" data-template={template}>
      <div className="stub__content">
        <h1>{title}</h1>
        <p>{body?.text}</p>
        <p>Page not built yet.</p>
      </div>
    </main>
  );
}
