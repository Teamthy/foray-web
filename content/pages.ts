import type { PageContent } from "./types.ts";

// Marvin Percival approved all rewritten (draft) copy on every page on 2026-12-06 (relayed by
// the owner). New or changed copy starts as "draft" in content/rewrite*.ts and home.ts and
// becomes "signed-off" here only when it has been approved.
export const signOff = { by: "Marvin Percival", on: "2026-12-06" } as const;

import { homeItems } from "./home.ts";
import { pageText } from "./page-text.ts";
import { rewrite } from "./rewrite.ts";
import { rewriteDocs } from "./rewrite-docs.ts";
import { rewriteGuides } from "./rewrite-guides.ts";
import { rewriteExamples } from "./rewrite-examples.ts";
import { rewriteIntegrate } from "./rewrite-integrate.ts";
import { rewriteSpecs } from "./rewrite-specs.ts";

const draftPages: Readonly<Record<string, PageContent>> = {
  "/": [
    ...homeItems,
  ],
  "/companion": rewrite["/companion"],
  "/trust-model": rewrite["/trust-model"],
  "/proofs": rewrite["/proofs"],
  "/proofs/technical": rewrite["/proofs/technical"],
  "/about": rewrite["/about"],
  "/glossary": rewrite["/glossary"],
  "/specification": rewriteDocs["/specification"],
  "/specs/custody-model": rewriteSpecs["/specs/custody-model"],
  "/specs/verifier": rewriteSpecs["/specs/verifier"],
  "/docs": rewriteDocs["/docs"],
  "/docs/api-reference": rewriteSpecs["/docs/api-reference"],
  "/docs/client-credentials": rewriteIntegrate["/docs/client-credentials"],
  "/docs/custody-receiver": rewriteIntegrate["/docs/custody-receiver"],
  "/docs/onboarding": rewriteDocs["/docs/onboarding"],
  "/docs/auditor-verification-walk": rewriteIntegrate["/docs/auditor-verification-walk"],
  "/docs/custody-payload-example": rewriteIntegrate["/docs/custody-payload-example"],
  "/docs/custody-receiver-example": pageText["/docs/custody-receiver-example"],
  "/implementers": rewriteDocs["/implementers"],
  "/examples": rewriteGuides["/examples"],
  "/examples/cash-sale": rewriteExamples["/examples/cash-sale"],
  "/examples/depreciation": rewriteExamples["/examples/depreciation"],
  "/examples/batch-payment": rewriteExamples["/examples/batch-payment"],
  "/examples/auto-loan": rewriteExamples["/examples/auto-loan"],
  "/examples/energy-p-p-a": rewriteExamples["/examples/energy-p-p-a"],
  "/examples/fx-spot": rewriteExamples["/examples/fx-spot"],
  "/examples/manufacturing": rewriteExamples["/examples/manufacturing"],
  "/examples/overnight-repo": rewriteExamples["/examples/overnight-repo"],
  "/examples/salesforce-opportunity": rewriteExamples["/examples/salesforce-opportunity"],
  "/examples/payroll": rewriteExamples["/examples/payroll"],
  "/examples/governance-agent-activity": rewriteExamples["/examples/governance-agent-activity"],
  "/guides": rewriteGuides["/guides"],
  "/guides/defense-contractors": rewriteGuides["/guides/defense-contractors"],
  "/guides/financial-services": rewriteGuides["/guides/financial-services"],
  "/guides/manufacturing-supply-chain": rewriteGuides["/guides/manufacturing-supply-chain"],
  "/guides/energy": rewriteGuides["/guides/energy"],
  "/licence": [
    { id: "title", kind: "heading", text: "License", status: "draft", source: { page: "/", capturedAt: "2026-12-05" } },
    { id: "body", kind: "paragraph", text: homeItems.find((item) => item.id === "licence")!.text, status: "draft", source: { page: "/", capturedAt: "2026-12-05" } },
  ],
};

export const pages: Readonly<Record<string, PageContent>> = Object.fromEntries(
  Object.entries(draftPages).map(([path, items]) => [path, items.map((item) => (item.status === "draft" ? { ...item, status: "signed-off" as const } : item))]),
);
