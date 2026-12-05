// Questions are ours. Answers are the current site's words (docs/FAQ-DRAFT.md).
// Hidden on the public domain until Marvin approves each answer.
export const faqApproved = false;

export const faqEnabled = faqApproved || process.env.VERCEL_ENV !== "production";

export const faq: readonly { question: string; answer: string[] }[] = [
  { question: "What is FORAY?", answer: ["FORAY is an open, published way to make business records tamper-evident: provably unchanged from the moment they exist. DUNIN7 publishes the rules and the tools. Systems that create records follow them. People who check records rely on them."] },
  { question: "Does FORAY store my records?", answer: ["Your records never leave you, and the public entry reveals nothing about what they say.", "Only fingerprints reach the public chain. The record stays with its owner."] },
  { question: "What does an anchor prove?", answer: ["An anchor proves who asserted what, and when. It also proves the assertion has not changed since."] },
  { question: "Why a protocol and not a product?", answer: ["A product's evidence dies with its vendor. A protocol's evidence survives, because the rules for making and checking records are public."] },
  { question: "Why does FORAY use Kaspa?", answer: ["FORAY writes the entry to Kaspa, a public blockchain chosen because entries are fast and cheap enough to record business as it happens. Kaspa is the first home for those entries, not the only one the design allows."] },
  { question: "How can I check a record myself?", answer: ["Anyone, you, your auditor, a stranger, can confirm two things. These exact records existed when we say they did. And nobody has altered them since. No trust in us required; no permission needed."] },
  { question: "Do I have to buy FORAY?", answer: ["You don't buy FORAY. You require it, or you implement it."] },
  { question: "Can anyone use the FORAY rules?", answer: ["The FORAY rules (the specification, the wire 4.3 schema and the generator skill) are published under the Creative Commons Attribution 4.0 licence (CC BY 4.0): anyone may use them, with credit to DUNIN7. The code of DUNIN7's validator and anchoring service is © DUNIN7, all rights reserved.", "Source: footer of every page, and `/licence`", "## 9. Where does the name FORAY come from?\nThe name comes from \"4A\", the four kinds of parts a record can carry: Arrangements (agreements made), Accruals (amounts worked out), Anticipations (what comes next), Actions (what actually happened)."] },
];
