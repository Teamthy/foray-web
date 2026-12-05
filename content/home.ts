import type { ContentItem } from "./types.ts";

// Every item quotes content/source/home.txt word for word (captured 2026-12-05).
// Words belong to DUNIN7. Marvin approves each claim before the public launch.
const source = { page: "/", capturedAt: "2026-12-05" };
const item = (id: string, kind: ContentItem["kind"], text: string): ContentItem => ({ id, kind, text, status: "approved", source });

export const homeItems: readonly ContentItem[] = [
  item("eyebrow", "label", "Tamper-evident transaction evidence"),
  item("hero-title", "heading", "An open protocol for the form of the record — not the system that produces it."),
  item("hero-1", "paragraph", "FORAY is an open, published way to make business records tamper-evident: provably unchanged from the moment they exist. DUNIN7 publishes the rules and the tools. Systems that create records follow them. People who check records rely on them."),
  item("hero-2", "paragraph", "Standards like this spread by pull, not push. The parties who need the evidence demand it — nobody has to connect systems one vendor at a time."),
  item("hero-3", "paragraph", "New to FORAY? The plain-English companion explains what it is, why it exists, and what it means for you."),
  item("hero-try", "paragraph", "Try it: describe a transaction and see it as a FORAY record, checked by the live validator and, if you choose, anchored on Kaspa."),
  item("problem-label", "label", "THE PROBLEM"),
  item("problem-title", "heading", "Transaction evidence you can't take outside the building"),
  item("problem-lead", "paragraph", "Enterprises spend heavily on audits, and the core difficulty never changes. You must prove — to someone who does not trust your systems — that a transaction happened the way your records say it did."),
  item("p1-title", "heading", "Fragmented records"),
  item("p1", "paragraph", "Contracts in one system, calculations in spreadsheets, payments in another. Anyone verifying the full picture must reconstruct it manually, across systems that don't share a format."),
  item("p2-title", "heading", "Records that can be revised"),
  item("p2", "paragraph", "Conventional audit logs often live in the same databases as the transactions, under the same administrators. The people best placed to commit fraud are also best placed to adjust the trail that would reveal it."),
  item("p3-title", "heading", "Late detection"),
  item("p3", "paragraph", "Problems surface months or years later, at periodic audits. By then the record has often moved systems, gone to archive, or quietly changed — and nobody can prove which version came first."),
  item("p4-title", "heading", "Privacy against transparency"),
  item("p4", "paragraph", "Full transparency exposes competitive secrets; full privacy prevents verification. Most systems pick one and give up the other."),
  item("solution-label", "label", "WHAT FORAY DOES ABOUT IT"),
  item("solution-title", "heading", "Records that prove themselves"),
  item("solution", "paragraph", "Every FORAY record gets a fingerprint unique to its exact contents. That fingerprint locks into a public entry on a blockchain nobody can edit. From then on, any change to any copy shows: the changed copy no longer matches the public entry. Your records never leave you, and the public entry reveals nothing about what they say."),
  item("d1", "label", "An event"),
  item("d1s", "label", "a payment, a decision"),
  item("d2", "label", "FORAY record"),
  item("d2s", "label", "what happened, written down"),
  item("d3", "label", "Fingerprint"),
  item("d3s", "label", "unique to these exact bytes"),
  item("d4", "label", "Public entry"),
  item("d4s", "label", "a blockchain nobody can edit"),
  item("d5", "label", "Changed copy"),
  item("d5s", "label", "one character different"),
  item("d6", "label", "no match"),
  item("d6s", "label", "the match breaks — the change shows"),
  item("start-label", "label", "WHERE TO START"),
  item("start-title", "heading", "Three pages tell the story"),
  item("start", "paragraph", "The plain-English companion is the front door: what FORAY is, why it exists, and what it means for you. The trust model says exactly what a FORAY proof covers — and where its job ends. The proofs page shows a real record checked, end to end. And the industry guides speak your sector's language."),
  item("protocol-title", "heading", "Why a protocol, not a product"),
  item("protocol-1", "paragraph", "Transaction evidence is only useful if anyone can check it at any time — without trusting the system, or the company, behind it. That rules out a product. A product's evidence dies with its vendor. A protocol's evidence survives, because the rules for making and checking records are public. FORAY therefore defines the form of tamper-evident records: published rules that anyone can implement and anyone can check. DUNIN7 publishes the rules and the tools. Systems that create records follow them. People who check records rely on them."),
  item("require", "paragraph", "You don't buy FORAY. You require it, or you implement it."),
  item("demand-title", "heading", "Adopted by demand, not sold by integration"),
  item("demand", "paragraph", "DUNIN7 does not spread FORAY by plugging it into each business system, vendor by vendor. Customers drive adoption. A company writes the requirement into its purchasing or renewal terms — records in the published FORAY format, anchored — and the vendor follows the published rules to meet it. This is how open standards spread. Nobody buys them; buyers require them of the systems they already use. And a requirement only works when anyone can check it. That is why the rules are public."),
  item("anchor-title", "heading", "What an anchor proves"),
  item("anchor-1", "paragraph", "An anchor proves who asserted what, and when. It also proves the assertion has not changed since."),
  item("anchor-2", "paragraph", "Tamper-evidence changes the economics of lying: a false record must be born false — complete and consistent from the start — and it stays tied to its maker for good. It cannot be quietly revised when questions come."),
  item("anchor-3", "paragraph", "For evidence whose proof material is held per the custody model, FORAY makes any alteration since anchoring detectable — so the record an auditor examines is provably the record originally produced, or provably not. The trust model states exactly what every FORAY proof covers."),
  item("who-label", "label", "WHO RELIES ON IT"),
  item("who-title", "heading", "Enterprise audit today. AI-agent oversight next."),
  item("who-1", "paragraph", "Auditors and regulators, checking that the records they examine are the records originally made."),
  item("who-2", "paragraph", "Companies whose systems each describe the same deal differently — FORAY doesn't change the systems. It gives their evidence one common, checkable form, so records from two platforms can be compared the same way."),
  item("who-3", "paragraph", "And software agents are starting to make commitments that matter. The question is the same — who committed to what, and when, and has the record changed? So is the answer."),
  item("kaspa-title", "heading", "Why Kaspa first?"),
  item("kaspa-1", "paragraph", "Each public entry comes from a record's fingerprint, and it reveals nothing about the record. FORAY writes the entry to Kaspa — a public blockchain chosen because entries are fast and cheap enough to record business as it happens. Kaspa is the first home for those entries, not the only one the design allows."),
  item("kaspa-2", "paragraph", "The evidence layer has to outlive the systems it evidences, and it has to be checkable by parties who trust none of them. That is a protocol's job, not a product's."),
  item("real-label", "label", "REAL TODAY"),
  item("real-title", "heading", "Two records you can check right now"),
  item("real", "paragraph", "Two real records sit anchored on Kaspa right now — one finance, one governance. We publish everything you need to check them. The proofs page shows each one checked, end to end."),
  item("real-link", "link", "See a record checked →"),
  item("information-address", "paragraph", "FORAY Information — foray@dunin7.com"),
  item("licence", "paragraph", "The FORAY rules (the specification, the wire 4.3 schema and the generator skill) are published under the Creative Commons Attribution 4.0 licence (CC BY 4.0): anyone may use them, with credit to DUNIN7. The code of DUNIN7's validator and anchoring service is © DUNIN7, all rights reserved."),
];

const byId = new Map(homeItems.map((entry) => [entry.id, entry.text]));

// Throws on an unknown id, so a typo cannot show an empty string on the page.
export function h(id: string): string {
  const text = byId.get(id);
  if (text === undefined) throw new Error(`Unknown home item: ${id}`);
  return text;
}
