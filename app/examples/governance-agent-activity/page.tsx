import type { Metadata } from "next";
import { StubPage } from "@/components/StubPage";
import { loadPage } from "@/content/loader";
import { routes } from "@/content/nav";

export const metadata: Metadata = { robots: { index: false } };

export default function Page() {
  const routePath = "/examples/governance-agent-activity";
  return <StubPage title={loadPage(routePath)[0].text} template={routes[routePath].template} routePath={routePath} />;
}
