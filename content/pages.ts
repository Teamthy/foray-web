import type { PageContent } from "./types.ts";
import { homeItems } from "./home.ts";
import { pageText } from "./page-text.ts";
import { rewrite } from "./rewrite.ts";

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
  "/companion": rewrite["/companion"],
  "/trust-model": rewrite["/trust-model"],
  "/proofs": rewrite["/proofs"],
  "/about": rewrite["/about"],
  "/glossary": rewrite["/glossary"],
  "/specification": pageText["/specification"],
  "/specs/custody-model": placeholders("/specs/custody-model"),
  "/specs/verifier": placeholders("/specs/verifier"),
  "/docs": pageText["/docs"],
  "/docs/api-reference": placeholders("/docs/api-reference"),
  "/docs/client-credentials": placeholders("/docs/client-credentials"),
  "/docs/custody-receiver": placeholders("/docs/custody-receiver"),
  "/docs/onboarding": pageText["/docs/onboarding"],
  "/docs/auditor-verification-walk": placeholders("/docs/auditor-verification-walk"),
  "/docs/custody-payload-example": placeholders("/docs/custody-payload-example"),
  "/docs/custody-receiver-example": placeholders("/docs/custody-receiver-example"),
  "/implementers": pageText["/implementers"],
  "/examples": pageText["/examples"],
  "/examples/cash-sale": pageText["/examples/cash-sale"],
  "/examples/depreciation": pageText["/examples/depreciation"],
  "/examples/batch-payment": pageText["/examples/batch-payment"],
  "/examples/auto-loan": pageText["/examples/auto-loan"],
  "/examples/energy-p-p-a": pageText["/examples/energy-p-p-a"],
  "/examples/fx-spot": pageText["/examples/fx-spot"],
  "/examples/manufacturing": pageText["/examples/manufacturing"],
  "/examples/overnight-repo": pageText["/examples/overnight-repo"],
  "/examples/salesforce-opportunity": pageText["/examples/salesforce-opportunity"],
  "/examples/payroll": pageText["/examples/payroll"],
  "/examples/governance-agent-activity": pageText["/examples/governance-agent-activity"],
  "/guides": pageText["/guides"],
  "/guides/defense-contractors": pageText["/guides/defense-contractors"],
  "/guides/financial-services": pageText["/guides/financial-services"],
  "/guides/manufacturing-supply-chain": pageText["/guides/manufacturing-supply-chain"],
  "/guides/energy": pageText["/guides/energy"],
  "/licence": [
    { id: "title", kind: "heading", text: "[TITLE]", status: "placeholder", source: { page: "/", capturedAt: "2026-12-05" } },
    { id: "body", kind: "paragraph", text: homeItems.find((item) => item.id === "licence")!.text, status: "approved", source: { page: "/", capturedAt: "2026-12-05" } },
  ],
};
