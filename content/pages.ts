import type { PageContent } from "./types.ts";
import { homeItems } from "./home.ts";
import { pageText } from "./page-text.ts";
import { rewrite } from "./rewrite.ts";
import { rewriteDocs } from "./rewrite-docs.ts";
import { rewriteGuides } from "./rewrite-guides.ts";
import { rewriteExamples } from "./rewrite-examples.ts";
import { rewriteIntegrate } from "./rewrite-integrate.ts";
import { rewriteSpecs } from "./rewrite-specs.ts";
import { signedOffHashes } from "./signoff-baseline.ts";

// Marvin Percival approved all the rewritten (draft) copy on every page on 2026-12-06 (relayed by
// the owner). The approval covers the text as it stood then: content/signoff-baseline.ts holds a
// fingerprint of each approved item. An item whose text still matches is served as "signed-off".
// New or changed copy no longer matches, so it stays "draft" until Marvin approves it and
// `npm run signoff` records it. Run that only for text he has approved.
export const signOff = { by: "Marvin Percival", on: "2026-12-06" } as const;

export function textHash(text: string): string {
  // cyrb53: a small, fast, non-secret fingerprint. It spots a changed text; it is not security.
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

export const draftPages: Readonly<Record<string, PageContent>> = {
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
    { id: "plain", kind: "paragraph", text: "In plain terms: you may copy, share and build on the FORAY rules, as long as you give credit to DUNIN7 and say if you changed them.", status: "draft", source: { page: "/", capturedAt: "2026-12-05" } },
    { id: "cc", kind: "paragraph", text: "CC stands for Creative Commons, a non-profit that publishes standard open licenses. BY means you must give credit.", status: "draft", source: { page: "/", capturedAt: "2026-12-05" } },
  ],
};

export const pages: Readonly<Record<string, PageContent>> = Object.fromEntries(
  Object.entries(draftPages).map(([path, items]) => [
    path,
    items.map((item) => (item.status === "draft" && signedOffHashes[`${path}#${item.id}`] === textHash(item.text) ? { ...item, status: "signed-off" as const } : item)),
  ]),
);
