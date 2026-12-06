import type { SourceTag } from "./types.ts";

export type Template = "home" | "article" | "reference" | "example" | "index" | "legal";
export type Route = { label: string; template: Template };

export const routes: Readonly<Record<string, Route>> = {
  "/": { label: "Home", template: "home" },
  "/companion": { label: "Companion", template: "article" },
  "/trust-model": { label: "Trust model", template: "article" },
  "/proofs": { label: "Proofs", template: "article" },
  "/proofs/technical": { label: "Proofs in detail", template: "reference" },
  "/about": { label: "About", template: "article" },
  "/glossary": { label: "Glossary", template: "reference" },
  "/specification": { label: "Specification", template: "reference" },
  "/specs/custody-model": { label: "Custody model", template: "reference" },
  "/specs/verifier": { label: "Verifier", template: "reference" },
  "/docs": { label: "Docs", template: "index" },
  "/docs/api-reference": { label: "API reference", template: "reference" },
  "/docs/client-credentials": { label: "Client credentials", template: "reference" },
  "/docs/custody-receiver": { label: "Custody receiver", template: "reference" },
  "/docs/onboarding": { label: "Onboarding", template: "article" },
  "/docs/auditor-verification-walk": { label: "Auditor verification walk", template: "article" },
  "/docs/custody-payload-example": { label: "Custody payload example", template: "reference" },
  "/docs/custody-receiver-example": { label: "Custody receiver example", template: "reference" },
  "/implementers": { label: "Implementers", template: "article" },
  "/examples": { label: "Examples", template: "index" },
  "/examples/cash-sale": { label: "Cash sale", template: "example" },
  "/examples/depreciation": { label: "Depreciation", template: "example" },
  "/examples/batch-payment": { label: "Batch payment", template: "example" },
  "/examples/auto-loan": { label: "Auto loan", template: "example" },
  "/examples/energy-p-p-a": { label: "Energy PPA", template: "example" },
  "/examples/fx-spot": { label: "FX spot", template: "example" },
  "/examples/manufacturing": { label: "Manufacturing", template: "example" },
  "/examples/overnight-repo": { label: "Overnight repo", template: "example" },
  "/examples/salesforce-opportunity": { label: "Salesforce opportunity", template: "example" },
  "/examples/payroll": { label: "Payroll", template: "example" },
  "/examples/governance-agent-activity": { label: "Governance agent activity", template: "example" },
  "/guides": { label: "Guides", template: "index" },
  "/guides/defense-contractors": { label: "Defense contractors", template: "article" },
  "/guides/financial-services": { label: "Financial services", template: "article" },
  "/guides/manufacturing-supply-chain": { label: "Manufacturing supply chain", template: "article" },
  "/guides/energy": { label: "Energy", template: "article" },
  "/licence": { label: "License", template: "legal" },
};

function items(paths: string[]) {
  return paths.map((path) => ({ path, label: routes[path].label }));
}

export const navigation = [
  { label: "Understand", items: items(["/companion", "/trust-model", "/proofs", "/about", "/glossary"]) },
  { label: "Standard", items: items(["/specification", "/specs/custody-model", "/specs/verifier"]) },
  { label: "Docs", items: items(["/docs", "/implementers", "/proofs/technical", "/docs/api-reference", "/docs/client-credentials", "/docs/custody-receiver", "/docs/onboarding", "/docs/auditor-verification-walk", "/docs/custody-payload-example", "/docs/custody-receiver-example"]) },
  { label: "Examples", items: items(["/examples", "/examples/cash-sale", "/examples/depreciation", "/examples/batch-payment", "/examples/auto-loan", "/examples/energy-p-p-a", "/examples/fx-spot", "/examples/manufacturing", "/examples/overnight-repo", "/examples/salesforce-opportunity", "/examples/payroll", "/examples/governance-agent-activity"]) },
  { label: "Guides", items: items(["/guides", "/guides/defense-contractors", "/guides/financial-services", "/guides/manufacturing-supply-chain", "/guides/energy"]) },
] as const;

export const tryIt: { url: string; source: SourceTag } = {
  url: "https://try-foray.dunin7.com",
  source: { page: "/", capturedAt: "2026-12-05" },
};
