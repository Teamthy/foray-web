import type { ContentItem } from "./types.ts";

// Home page words. The owner asked on 2026-12-05 for short marketing copy in place of the
// full source text. Each "draft" item is rewritten from the source page in its tag and adds
// no new fact. Marvin approves every draft before the public launch.
// "approved" items are word-for-word quotes of content/source/home.txt.
const at = "2026-12-05";
const draft = (id: string, kind: ContentItem["kind"], text: string, page = "/"): ContentItem =>
  ({ id, kind, text, status: "draft", source: { page, capturedAt: at } });
const quote = (id: string, kind: ContentItem["kind"], text: string): ContentItem =>
  ({ id, kind, text, status: "approved", source: { page: "/", capturedAt: at } });

export const homeItems: readonly ContentItem[] = [
  // Hero
  draft("pill", "label", "An open protocol for tamper-evident records"),
  draft("hero-title-1", "heading", "Business records that"),
  draft("hero-title-2", "heading", "prove themselves."),
  draft("hero-sub", "paragraph", "FORAY gives every transaction record a public fingerprint. Change one character in any copy and it shows. Anyone can check it, without trusting you or us."),

  // Strip
  draft("strip", "paragraph", "Open rules. Public proof. Nothing to buy."),
  draft("chip-1", "label", "Published specification", "/specification"),
  draft("chip-2", "label", "Rules under CC BY 4.0"),
  draft("chip-3", "label", "Anchored on Kaspa"),
  draft("chip-4", "label", "Live validator"),
  draft("chip-5", "label", "Wire 4.3 schema"),
  draft("chip-6", "label", "Records stay with you"),

  // How it works
  draft("how-label", "label", "How FORAY works"),
  draft("how-title", "heading", "From a business event to evidence anyone can check"),
  draft("how-1-title", "heading", "Write the record"),
  draft("how-1", "paragraph", "A payment, a contract or a decision becomes a FORAY record, in one published form that people and software can both read.", "/companion"),
  draft("how-2-title", "heading", "Fingerprint it"),
  draft("how-2", "paragraph", "The record gets a fingerprint unique to its exact contents. The same bytes always give the same fingerprint."),
  draft("how-3-title", "heading", "Anchor it in public"),
  draft("how-3", "paragraph", "The fingerprint locks into a public entry on a blockchain nobody can edit, as business happens."),
  draft("how-4-title", "heading", "Keep your records private"),
  draft("how-4", "paragraph", "Your records never leave you. The public entry reveals nothing about what they say."),
  draft("how-5-title", "heading", "Let anyone check"),
  draft("how-5", "paragraph", "You, your auditor or a stranger can check a record against its public entry. No trust or permission needed.", "/proofs"),
  draft("how-6-title", "heading", "See every change"),
  draft("how-6", "paragraph", "Change one character in any copy and the match breaks. A record cannot be quietly revised or backdated.", "/trust-model"),

  // Who relies on it
  draft("who-label", "label", "Who relies on it"),
  draft("who-title", "heading", "Evidence that holds up outside the building."),
  draft("who-1-title", "heading", "Audit with evidence that holds still"),
  draft("who-1", "paragraph", "Auditors and regulators check that the records they examine are the records originally made."),
  draft("who-2-title", "heading", "Compare records across systems"),
  draft("who-2", "paragraph", "Two platforms describe the same deal differently. FORAY gives their evidence one common, checkable form."),
  draft("who-3-title", "heading", "Oversee AI agents"),
  draft("who-3", "paragraph", "Software agents now make commitments that matter. FORAY records who committed to what, and when."),
  draft("who-4-title", "heading", "Speak your sector's language"),
  draft("who-4", "paragraph", "Guides for defense contractors, financial services, manufacturing and energy.", "/guides"),

  // Worked examples
  draft("ex-label", "label", "Worked examples"),
  draft("ex-title", "heading", "Real business records, in one common form."),
  draft("ex-sub", "paragraph", "Eleven worked records, from a cash sale to an AI agent's activity. Every one made by the FORAY generator and validated with zero findings.", "/examples"),
  draft("ex-cta", "link", "Explore examples"),

  // What an anchor proves
  draft("proof-label", "label", "What an anchor proves"),
  draft("proof-title", "heading", "Proof you can check, not promises you trust"),
  draft("proof-1", "paragraph", "An anchor proves who asserted what, and when. And that it has not changed since."),
  draft("proof-1-by", "label", "The anchor"),
  draft("proof-2", "paragraph", "A false record must be born false, complete from the start. It stays tied to its maker for good."),
  draft("proof-2-by", "label", "The economics of lying"),
  draft("proof-3", "paragraph", "A product's evidence dies with its vendor. A protocol's evidence survives, because the rules are public."),
  draft("proof-3-by", "label", "Why a protocol"),
  draft("proof-4", "paragraph", "You don't buy FORAY. You require it, or you implement it."),
  draft("proof-4-by", "label", "How it spreads"),
  draft("proof-5", "paragraph", "Entries go to Kaspa, fast and cheap enough to record business as it happens. The first home, not the only one."),
  draft("proof-5-by", "label", "Why Kaspa first"),
  draft("proof-6", "paragraph", "Two real records sit anchored on Kaspa right now. One finance, one governance. Check them yourself."),
  draft("proof-6-by", "label", "Real today"),

  // FAQ
  draft("faq-label", "label", "FAQs"),
  draft("faq-title", "heading", "Questions about FORAY?"),

  // Closing call to action
  draft("cta-title", "heading", "Ready to make your records prove themselves?"),
  draft("cta-sub", "paragraph", "Describe a transaction and see it as a FORAY record, checked by the live validator."),

  // Footer
  draft("footer-about", "paragraph", "An open protocol for tamper-evident transaction evidence. DUNIN7 publishes the rules and the tools."),
  quote("information-address", "paragraph", "FORAY Information — foray@dunin7.com"),
  quote("licence", "paragraph", "The FORAY rules (the specification, the wire 4.3 schema and the generator skill) are published under the Creative Commons Attribution 4.0 licence (CC BY 4.0): anyone may use them, with credit to DUNIN7. The code of DUNIN7's validator and anchoring service is © DUNIN7, all rights reserved."),
];

const byId = new Map(homeItems.map((entry) => [entry.id, entry.text]));

// Throws on an unknown id, so a typo cannot show an empty string on the page.
export function h(id: string): string {
  const text = byId.get(id);
  if (text === undefined) throw new Error(`Unknown home item: ${id}`);
  return text;
}
