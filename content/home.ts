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
  draft("hero-sub", "paragraph", "Who checks the people who keep the records? Anyone can. FORAY gives every business record a public fingerprint, and if one character changes in any copy, the match breaks."),

  // Strip
  draft("strip", "paragraph", "Open rules. Public proof. Nothing to buy."),
  draft("chip-1", "label", "Published specification", "/specification"),
  draft("chip-2", "label", "Rules under CC BY 4.0"),
  draft("chip-3", "label", "Anchored on Kaspa"),
  draft("chip-4", "label", "Live validator"),
  draft("chip-5", "label", "Wire 4.3 schema"),
  draft("chip-6", "label", "Records stay with you"),

  // How it works
  // The problem
  draft("prob-label", "label", "The problem"),
  draft("prob-title", "heading", "Who checks the person who keeps the records?"),
  draft("prob-sub", "paragraph", "Picture a bookkeeper at a small company. (An invented example.) She keeps the records. She also keeps the log that shows who changed them. Same database, same administrators. So who checks her? The usual answer is the auditor, months later. But the auditor examines what the system shows, and the system is hers to edit. That is the hard part of every audit: you must prove to someone who does not trust your systems that a transaction happened the way your records say."),
  draft("prob-1-title", "heading", "The records are scattered"),
  draft("prob-1", "paragraph", "One transaction leaves traces in many places. The contract sits in one system, the calculation in a spreadsheet, the payment in a third. Whoever checks the full picture has to rebuild it by hand."),
  draft("prob-2-title", "heading", "The evidence can be edited"),
  draft("prob-2", "paragraph", "Audit logs often live in the same databases as the transactions, under the same administrators. The people best placed to commit fraud can also edit the evidence."),
  draft("prob-3-title", "heading", "The check comes late"),
  draft("prob-3", "paragraph", "Problems tend to surface months or years later, at the next audit. By then the record may have moved, been archived or quietly changed."),
  draft("prob-4-title", "heading", "Privacy and proof pull apart"),
  draft("prob-4", "paragraph", "Full transparency exposes business secrets. Full privacy prevents checking. Most systems pick one and give up the other."),

  draft("how-label", "label", "How FORAY works"),
  draft("how-title", "heading", "What happens when one character changes?"),
  draft("how-1-title", "heading", "Write the record"),
  draft("how-1", "paragraph", "A payment, a contract or a decision becomes a FORAY record, in one published form that people and software can both read.", "/companion"),
  draft("how-2-title", "heading", "Fingerprint it"),
  draft("how-2", "paragraph", "The record gets a fingerprint unique to its exact contents. The same bytes always give the same fingerprint."),
  draft("how-3-title", "heading", "Anchor it in public"),
  draft("how-3", "paragraph", "The fingerprint locks into a public entry on a blockchain nobody can edit, as business happens. Think of a wax seal pressed on the day a letter is signed. The seal says nothing about the letter, but a broken seal tells everyone something changed. (An analogy only.)"),
  draft("how-4-title", "heading", "Keep your records private"),
  draft("how-4", "paragraph", "Your records never leave you. The public entry reveals nothing about what they say."),
  draft("how-5-title", "heading", "Let anyone check"),
  draft("how-5", "paragraph", "You, your auditor or a stranger can compare a record with its public entry. Nobody needs trust or permission.", "/proofs"),
  draft("how-6-title", "heading", "See every change"),
  draft("how-6", "paragraph", "Change one character in any copy and the match breaks. Any later change shows.", "/trust-model"),

  // Who relies on it
  draft("who-label", "label", "Who relies on it"),
  draft("who-title", "heading", "Who needs proof that holds still?"),
  draft("who-1-title", "heading", "Auditors and regulators"),
  draft("who-1", "paragraph", "They examine records, and they need to know the records in front of them are the records originally made."),
  draft("who-2-title", "heading", "Anyone with more than one system"),
  draft("who-2", "paragraph", "Take one transaction as it sits in your ERP, your bank file and your contract store. Three systems, one event. The records can be matched by fingerprint, not by hand."),
  draft("who-3-title", "heading", "Anyone running AI agents"),
  draft("who-3", "paragraph", "An agent acts, and later someone asks who allowed it. Each agent action, and the authority it acted under, becomes a record anyone can check afterward."),
  draft("who-4-title", "heading", "Every sector"),
  draft("who-4", "paragraph", "Finance, supply chain, health and public sector records use the terms your people already use, in the same common form.", "/guides"),

  // Where to start
  draft("start-label", "label", "Where to start"),
  draft("start-title", "heading", "Three pages tell the story"),
  draft("start-1-title", "heading", "The plain-English companion"),
  draft("start-1", "paragraph", "The front door. What FORAY is, why it exists and what it means for you.", "/companion"),
  draft("start-2-title", "heading", "The trust model"),
  draft("start-2", "paragraph", "Exactly what a FORAY proof covers, and where its job ends.", "/trust-model"),
  draft("start-3-title", "heading", "The proofs"),
  draft("start-3", "paragraph", "A real record, checked from start to finish.", "/proofs"),

  // Why
  draft("why-label", "label", "Why it is built this way"),
  draft("why-title", "heading", "A protocol, anchored in public"),
  draft("why-1-title", "heading", "What happens to evidence when the vendor disappears?"),
  draft("why-1", "paragraph", "Evidence is only useful if anyone can check it at any time, without trusting the system or the company behind it. Most evidence lives inside the product that made it, so a product's evidence dies with its vendor. A protocol's evidence survives, because the rules for making and checking records are public. DUNIN7 publishes the rules and the tools, and systems that create records follow them."),
  draft("why-2-title", "heading", "How does a protocol spread without a sales force?"),
  draft("why-2", "paragraph", "DUNIN7 does not plug FORAY into each business system one vendor at a time. The route runs through the buyer. A company writes the requirement into its purchasing or renewal terms, and the vendor follows the published rules to meet it. A requirement only works when anyone can check it, and anyone can check it only when the rules are public."),
  draft("why-3-title", "heading", "Why Kaspa?"),
  draft("why-3", "paragraph", "Each public entry comes from a record's fingerprint and reveals nothing about the record. FORAY writes the entry to Kaspa, a public blockchain chosen because entries are fast and cheap enough to record business as it happens. Kaspa is the first home for these entries. The design allows others."),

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
  draft("proof-2", "paragraph", "A false record has to be false from its first moment, in every detail, because it cannot be quietly edited later. And it stays tied to its maker for good."),
  draft("proof-2-by", "label", "The liar's problem"),
  draft("proof-3", "paragraph", "A product's evidence dies with its vendor. A protocol's evidence survives, because the rules are public."),
  draft("proof-3-by", "label", "Why a protocol"),
  draft("proof-4", "paragraph", "You don't buy FORAY. You require it, or you implement it."),
  draft("proof-4-by", "label", "How it spreads"),
  draft("proof-5", "paragraph", "Entries go to Kaspa, fast and cheap enough to record business as it happens. The first home, not the only one."),
  draft("proof-5-by", "label", "Why Kaspa first"),
  draft("proof-6", "paragraph", "Two demonstration records sit anchored on Kaspa right now, one finance, one decision record. Their contents are made up. The anchors are real. Pick one. Fingerprint your copy and compare it with the public entry. If a single character differs, the match breaks."),
  draft("proof-6-by", "label", "Real today"),

  // FAQ
  draft("faq-label", "label", "FAQs"),
  draft("faq-title", "heading", "Questions about FORAY?"),

  // Closing call to action
  draft("cta-title", "heading", "Start with one transaction."),
  draft("cta-sub", "paragraph", "Describe it in your own words and see it as a FORAY record, checked by the live validator."),

  // Footer
  draft("footer-about", "paragraph", "An open protocol for tamper-evident records. DUNIN7 publishes the rules and the tools."),
  quote("information-address", "paragraph", "FORAY Information — foray@dunin7.com"),
  draft("licence", "paragraph", "The FORAY rules (the specification, the wire 4.3 schema and the generator skill) are published under the Creative Commons Attribution 4.0 license (CC BY 4.0): anyone may use them, with credit to DUNIN7. The code of DUNIN7's validator and anchoring service is © DUNIN7, all rights reserved."),
];

const byId = new Map(homeItems.map((entry) => [entry.id, entry.text]));

// Throws on an unknown id, so a typo cannot show an empty string on the page.
export function h(id: string): string {
  const text = byId.get(id);
  if (text === undefined) throw new Error(`Unknown home item: ${id}`);
  return text;
}
