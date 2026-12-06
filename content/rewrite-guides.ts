import type { PageContent } from "./types.ts";
import { pageText } from "./page-text.ts";
import { overlay } from "./rewrite.ts";

// Edited copy for the guides and the examples index. Drafts for Marvin.
const custodyFour = "The exact record bytes.\nEverything returned at anchoring, including the salt that rebuilds the public entry.\nThe formula packages behind each declared method.\nThe anchor reference.";
const verify = "Anyone holding a record can check it without asking DUNIN7: take its fingerprint, rebuild the public entry with the salt, and match it on the chain. The Proofs page runs this on live mainnet anchors. The Verifier Specification sets out the steps for anyone building their own checker. A PASS means one thing: the record follows the published format.";

export const rewriteGuides: Readonly<Record<string, PageContent>> = {
  "/guides": overlay(pageText["/guides"], {
    p1: "Four sectors, one approach: the problem, the records, the custody and the check.",
    p2: "Each guide answers four questions for its sector. What is the evidence problem? How do FORAY records carry it? What does a holder keep? What does checking look like? Every guide links to worked examples made by FORAY's own tools.",
    p4: "Incurred-cost audits arrive years later. Labor, cost roll-ups and contract chains become records that stand without trusting the system that made them.",
    p7: "Control evidence and valuation history for rules that ask you to prove that was the number, then. Every cent lands where it should.",
    p10: "Work-order costs, inventory moves and supplier payments, with the limits of provenance stated plainly.",
    p13: "Power purchase agreements run for decades and settle monthly from meter readings. The records carry the term, every settlement and every curtailment.",
    p5: null, p8: null, p11: null, p14: null,
  }),

  "/guides/defense-contractors": overlay(pageText["/guides/defense-contractors"], {
    p1: "Cost, labor and contract evidence that survives an audit years later.",
    s3: "Who checks the books years later?",
    p4: "Government cost auditors arrive years after the fact. By then the ERP has changed, and the people who entered the timecards have moved on. The contractor must show labor distribution, cost allocation and asset charges, and prove today's records match the ones that existed then. Ordinary systems answer with access logs from the very system under review. FORAY anchors each record's commitment on a public chain. Any later edit shows, because the bytes no longer match.",
    s6: "What does a defense contract look like as records?",
    p7: "A contract is an Arrangement. A cost is an Accrual, with its method and inputs. An expected billing is an Anticipation. A payment or delivery is an Action. These worked examples carry the sector's patterns:",
    p8: "Payroll: a labor payment whose owner stays under seal. A party entitled to know can prove who it is, but the name never appears in the stored record.\nWork Order: materials, labor and overhead rolled into one expected transfer. The shape of a cost buildup.\nDepreciation: what a record keeps for a computation. The method, inputs, result and the formula's fingerprint, provably unchanged years later.\nCombined Payment: one payment cleared against several expected costs, exact to the cent.\nThe documentation page walks a full contract-led chain from agreement to payment.",
    p9: "There is no defense-specific example yet. The patterns above cover the sector's evidence. Any future example will come from FORAY's tools.",
    s11: "What does a holder have to keep?",
    p12: "The anchor stays on the chain. Using it depends on what you keep. For each anchored record, keep four things:",
    p13: custodyFour,
    p14: "A custody sheet shows the set is complete, and a second party can re-check it. The Evidence Custody Model has the full package and retention rules. When the audit arrives, custody is the half of the evidence the contractor owns.",
    s16: ["paragraph", "How does checking work?"],
    p17: verify,
  }),

  "/guides/energy": overlay(pageText["/guides/energy"], {
    p1: "Long-term commitments, meter-based settlement and evidence that lasts as long as the asset.",
    s3: "Who settles a dispute in year twelve?",
    p4: "A power purchase agreement binds parties for decades and settles every month from meter readings, prices and curtailment adjustments. Sooner or later a settlement is disputed, this month or in year twelve. The questions never change. What did the meter say? Which formula set the amount? What was paid against what was expected? Are these the records that existed then? FORAY anchors each settlement record on a public chain, so any later restatement shows. Old records stay checkable for good.",
    s6: "What does a power purchase agreement look like as records?",
    p7: "The agreement is an Arrangement, with its term. Each period's generation is an Accrual, with the meter reading and price as inputs. The expected payment is an Anticipation. The payment is an Action, split exactly. Worked examples:",
    p8: "Solar PPA: the sector's record end to end. A term agreement, two generation accruals and a partial payment after curtailment, split exactly.\nDepreciation: how a record keeps its method, inputs, result and formula fingerprint. A meter-based settlement carries its method the same way.\nCombined Payment: one payment cleared against several invoices, exact to the cent.",
    p9: "There is no renewable-credit example yet. A credit transfer uses the same shapes: a payment-style record pointing back to its agreement.",
    s11: "What does a holder have to keep?",
    p12: "The anchor stays on the chain. Using it depends on what you keep, so plan custody on the asset's lifetime, not the accounting period. For each anchored record, keep four things:",
    p13: custodyFour,
    p14: "A custody sheet shows the set is complete, and a second party can re-check it. Custody must outlive the people who captured it. The Evidence Custody Model has the full package, retention rules and refresh schedule.",
    s16: ["paragraph", "How does checking work?"],
    p17: verify,
  }),

  "/guides/financial-services": overlay(pageText["/guides/financial-services"], {
    p1: "Control evidence and valuation history for rules that ask: prove that was the number, then.",
    s3: "Who can show that was the number, then?",
    p4: "SOX control evidence and Basel model governance ask the same thing. When a valuation, reconciliation or control run is challenged, show the record as it was. Which method set the number? From which inputs? Was anything restated since? Multi-party deals add a second demand: every unit must land exactly where it should. FORAY anchors each record on a public chain, so later edits show. And its rules require a settlement's parts to add up to the total exactly, to the cent, with no rounding.",
    s6: "What do trades, funding and valuations look like as records?",
    p7: "An agreement or facility is an Arrangement. A valuation or interest amount is an Accrual, with its method and inputs. An expected payment is an Anticipation. A settlement leg is an Action. Worked examples:",
    p8: "FX Spot: two settlement legs, each in its own currency. The yen leg, with no decimal places, is exact under the same rule.\nOvernight Repo: funding whose closing settlement is exact to eleven digits.\nAuto Loan: the full chain from credit agreement to first payment.\nCombined Payment: one payment clearing two expected payments, attributed exactly.\nDepreciation: how a record keeps a method, inputs, result and formula fingerprint, provably unchanged years later.",
    s10: "What does a firm have to keep?",
    p11: "The anchor stays on the chain. Using it depends on what you keep. For each anchored record, keep four things:",
    p12: custodyFour,
    p13: "Lose a formula package and its fingerprint is stranded, just as a lost record strands its anchor. The Evidence Custody Model has the full package, retention rules and refresh schedule.",
    s15: "How does checking work?",
    p16: verify,
  }),

  "/guides/manufacturing-supply-chain": overlay(pageText["/guides/manufacturing-supply-chain"], {
    p1: "Work orders, inventory moves and supplier payments, with the limits of provenance stated plainly.",
    s3: "Who can prove a cost months later?",
    p4: "A work order's cost buildup, an inventory transfer, a supplier payment against several invoices. Each is easy to record and hard to prove later. Supply chains add claims about origin and handling, made by many parties over months. The dispute is rarely what the record says. It is whether this is the record, and who said so. FORAY answers the first part fully: any later edit breaks the match with the chain. On the second it states its limits plainly.",
    s6: "What do roll-ups, transfers and supplier payments look like as records?",
    p7: "A purchase order is an Arrangement. Materials, labor and overhead are Accruals, each with its method and inputs. An expected completion or payment is an Anticipation. The transfer or payment is an Action. Worked examples:",
    p8: "Work Order: three cost accruals rolled into one expected transfer, plus the inventory move that completes it.\nCombined Payment: a supplier payment cleared against two invoices, exact to the cent.\nCash Sale: the simplest case. One Action and nothing else.\nThe finance record on the Proofs page is itself a supplier payment against a purchase order, anchored on mainnet.",
    p9: "Provenance, stated exactly. Origin, handling and certification claims are statements by named parties. FORAY proves what each party claimed and that nobody changed it since. Certificates and inspection reports travel as fingerprint references. The holder keeps the documents.",
    s11: "What does a holder have to keep?",
    p12: "The anchor stays on the chain. Using it depends on what you keep. For each anchored record, keep five things:",
    p13: "The exact record bytes.\nEverything returned at anchoring, including the salt.\nThe formula packages behind each declared method.\nThe outside documents themselves. A fingerprint proves nothing if the document is gone.\nThe anchor reference.",
    p14: "The Evidence Custody Model has the full package and retention rules. A custody sheet shows the set is complete.",
    s16: ["paragraph", "How does checking work?"],
    p17: verify,
  }),

  "/examples": overlay(pageText["/examples"], {
    p1: "Eleven records on the 4.3 wire. Every one made by the FORAY generator and validated with zero findings. None is written by hand.",
    p3: ["heading", "Cash Sale: Action-Only Record"],
    s4: ["paragraph", "A walk-in sale. No contract, one component."],
    s8: ["paragraph", "Month-end depreciation with a formula and no payment."],
    s12: ["paragraph", "One payment clears two invoices, attributed exactly."],
    s16: ["paragraph", "A full four-part chain with two payments."],
    s20: ["paragraph", "A term agreement, two generation accruals and a partial payment after curtailment."],
    s24: ["paragraph", "Two legs, two currencies, and an exact zero-decimal yen allocation."],
    s28: ["paragraph", "Three cost accruals rolled into one completion and an inventory transfer."],
    s32: ["paragraph", "Secured funding with a settlement exact to eleven digits."],
    s36: ["paragraph", "From closed-won to cash. The source system's key rides in F2."],
    s40: ["paragraph", "An AI agent's authority, policy check, expected action and act."],
    s44: ["paragraph", "A payment with a sealed record owner."],
    s5: null, s9: null, s13: null, s17: null, s21: null, s25: null, s29: null, s33: null, s37: null, s41: null, s45: null,
    p6: null, p10: null, p14: null, p18: null, p22: null, p26: null, p30: null, p34: null, p38: null, p42: null, p46: null,
    p47: "Each page shows the record as readable JSON, its one-line canonical form, and the SHA-256 of exactly those bytes, which you can reproduce with any SHA-256 tool. These are teaching examples. None has been anchored.",
  }),
};
