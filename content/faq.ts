// FAQ. Short answers rewritten from the current site (docs/FAQ-DRAFT.md holds the word-for-word
// versions and their source pages). Marvin approves each answer before the public launch.
export const faqApproved = false;

export const faq: readonly { question: string; answer: string[] }[] = [
  { question: "What is FORAY?", answer: ["An open, published way to make business records tamper-evident: provably unchanged from the moment they exist. DUNIN7 publishes the rules and the tools."] },
  { question: "Does FORAY store my records?", answer: ["No. Your records never leave you. Only fingerprints reach the public chain, and they reveal nothing about what the records say."] },
  { question: "What does an anchor prove?", answer: ["Who asserted what, and when. And that the assertion has not changed since."] },
  { question: "How can I check a record myself?", answer: ["Anyone can confirm that a record existed when we say it did, and that nobody has altered it since. No trust in us and no permission needed."] },
  { question: "Why Kaspa?", answer: ["Entries on Kaspa are fast and cheap enough to record business as it happens. Kaspa is the first home for FORAY entries, not the only one the design allows."] },
  { question: "Do I have to buy FORAY?", answer: ["No. You require it of the systems you use, or you implement it. The rules are published under CC BY 4.0."] },
];
