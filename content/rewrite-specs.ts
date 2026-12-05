import type { PageContent } from "./types.ts";
import { pageText } from "./page-text.ts";
import { overlay } from "./rewrite.ts";

// The API reference and the two specifications. These are normative documents, so their rules
// stay word for word. Each page gets an edited plain-English opening (a draft for Marvin), and the
// revision history, superseded wording, provenance appendices and contact footers are cut from
// the page. The full documents with their history stay on the current site.
const history = /^(\(?Superseded wording|\*\(Superseded wording|\(v0\.\d+'s|v0\.\d+ Document Version line|What v0\.\d+'s own header|Prior superseded record|Nature of the v0\.\d+|In plain language, what v0\.\d+|\(Corrected at v0\.\d+: this footer|DUNIN7 — Done In Seven LLC)/;
function trim(route: string, lead: Record<string, string | null>, drop: string[] = []): PageContent {
  const edits: Record<string, string | null> = { ...lead };
  for (const item of pageText[route]) if (history.test(item.text) && !(item.id in edits)) edits[item.id] = null;
  for (const id of drop) edits[id] = null;
  return overlay(pageText[route], edits);
}

export const rewriteSpecs: Readonly<Record<string, PageContent>> = {
  "/docs/api-reference": trim("/docs/api-reference", {
    title: "API reference",
    p1: "Version 1.4, 2026-11-24. Base URL: https://foray.dunin7.com",
    s2: "In short",
    p3: "FORAY makes business records tamper-evident. Your system submits records. FORAY commits them, one at a time in direct mode or many at once in batched mode, and anchors the commitment on the Kaspa public chain. This page lists every route: who may call it, its limits, its request and response shapes, and every way it can refuse.",
    p4: "Two companion guides complete the set: the Client Credential Guide, on frk_ credentials, and the Custody Receiver Guide, on the endpoint that holds your proof material.",
    s69: "9. Cost",
    p70: "Anchoring is a paid service. For pricing, onboarding and administrator actions, contact FORAY onboarding at DUNIN7.",
  }, ["s71", "p72", "p73", "p74", "p75", "s76", "p77", "t78"]),

  "/specs/custody-model": trim("/specs/custody-model", {
    title: "Evidence custody model",
    p1: "Version 0.10, 2026-11-24. What a holder keeps for each anchor, how to show the set is complete, and what FORAY itself does and does not hold. The rules below are the specification's own words.",
  }, ["p2", "p3", "p4", "p5", "p6", "p7", "p8", "p9", "p10", "p11", "p12", "p13", "p14", "p15", "p16", "p17", "p18", "p19", "p20", "p21", "p22", "p23", "p24"]),

  "/specs/verifier": trim("/specs/verifier", {
    title: "Verifier specification",
    p1: "Version 0.14, in force since 2026-11-12. How a conformant verifier checks a FORAY record, a batch header and an anchored record against the chain, which verdicts it may give, and what a PASS does and does not claim. The rules below are the specification's own words.",
  }, ["p2", "p3", "p4", "p5", "p6", "p7", "p8", "p9", "p10", "p11", "p158"]),
};
