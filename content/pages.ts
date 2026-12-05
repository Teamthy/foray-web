import type { PageContent } from "./types.ts";
import { homeItems } from "./home.ts";
import { pageText } from "./page-text.ts";

// Replace these placeholders with approved verbatim text once reuse is authorised.
// The licence statement comes from the current site's footer, on the home page.
function placeholders(sourcePage: string): PageContent {
  const source = { page: sourcePage, capturedAt: "2026-12-05" };
  return [
    { id: "title", kind: "heading", text: "[TITLE]", status: "placeholder", source },
    { id: "body", kind: "paragraph", text: "[BODY]", status: "placeholder", source },
  ];
}

export const pages: Readonly<Record<string, PageContent>> = {
  "/": [
    ...homeItems,
  ],
  "/companion": pageText["/companion"],
  "/trust-model": pageText["/trust-model"],
  "/proofs": pageText["/proofs"],
  "/about": pageText["/about"],
  "/glossary": pageText["/glossary"],
  "/specification": placeholders("/specification"),
  "/specs/custody-model": placeholders("/specs/custody-model"),
  "/specs/verifier": placeholders("/specs/verifier"),
  "/docs": placeholders("/docs"),
  "/docs/api-reference": placeholders("/docs/api-reference"),
  "/docs/client-credentials": placeholders("/docs/client-credentials"),
  "/docs/custody-receiver": placeholders("/docs/custody-receiver"),
  "/docs/onboarding": placeholders("/docs/onboarding"),
  "/docs/auditor-verification-walk": placeholders("/docs/auditor-verification-walk"),
  "/docs/custody-payload-example": placeholders("/docs/custody-payload-example"),
  "/docs/custody-receiver-example": placeholders("/docs/custody-receiver-example"),
  "/implementers": placeholders("/implementers"),
  "/examples": placeholders("/examples"),
  "/examples/cash-sale": placeholders("/examples/cash-sale"),
  "/examples/depreciation": placeholders("/examples/depreciation"),
  "/examples/batch-payment": placeholders("/examples/batch-payment"),
  "/examples/auto-loan": placeholders("/examples/auto-loan"),
  "/examples/energy-p-p-a": placeholders("/examples/energy-p-p-a"),
  "/examples/fx-spot": placeholders("/examples/fx-spot"),
  "/examples/manufacturing": placeholders("/examples/manufacturing"),
  "/examples/overnight-repo": placeholders("/examples/overnight-repo"),
  "/examples/salesforce-opportunity": placeholders("/examples/salesforce-opportunity"),
  "/examples/payroll": placeholders("/examples/payroll"),
  "/examples/governance-agent-activity": placeholders("/examples/governance-agent-activity"),
  "/guides": placeholders("/guides"),
  "/guides/defense-contractors": placeholders("/guides/defense-contractors"),
  "/guides/financial-services": placeholders("/guides/financial-services"),
  "/guides/manufacturing-supply-chain": placeholders("/guides/manufacturing-supply-chain"),
  "/guides/energy": placeholders("/guides/energy"),
  "/licence": [
    { id: "title", kind: "heading", text: "[TITLE]", status: "placeholder", source: { page: "/", capturedAt: "2026-12-05" } },
    { id: "body", kind: "paragraph", text: homeItems.find((item) => item.id === "licence")!.text, status: "approved", source: { page: "/", capturedAt: "2026-12-05" } },
  ],
};
