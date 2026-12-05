// Plain meanings for the catalog codes (F1, F7 and so on) that appear in the page text.
// Each one is taken from what the specification and the worked examples say about the code.
// Drafts for Marvin to approve. A code with no entry here is shown without a tooltip.
export const codeMeanings: Readonly<Record<string, string>> = {
  F1: "Record identifier. The record's own ID.",
  F2: "Source record reference. The ID in the system the record came from. The same as F1 when the record starts here.",
  F3: "Record owner. Who the record belongs to.",
  F5: "Parties. The people or organizations involved.",
  F7: "Amount. The amount of the transaction.",
  F8: "Asset type. The currency or asset, written SCHEME:CODE, such as ISO4217:USD.",
  F9: "Settled amount. The amount an Action actually settles.",
  F11: "Effective date. When an agreement takes effect.",
  F13: "Period start. When the period an Accrual covers begins.",
  F14: "Period end. When the period ends, or the maturity date.",
  F15: "Status. Where the component stands. A governance record puts its verdict here.",
  F16: "Payment method, such as ACH. Optional. A record with no payment method, like an internal transfer, leaves it out.",
  F17: "Computation method. How an amount is worked out: Calculated, Valuation, FixedAmount or Estimated.",
  F18: "Formula identifier. A salted hash that proves which formula was declared. The formula itself is never in the record.",
  F19: "Formula inputs. The named values the formula used.",
  F20: "Formula output. The number the formula produced.",
  F21: "Allocations. How one payment splits across the items it settles. The parts must add up exactly to the settled amount (F9).",
  F22: "Arrangement references. Points back to the Arrangements this component comes from.",
  F23: "Accrual references. Points back to the Accruals this component builds on.",
  F24: "Anticipation references. Points back to the Anticipations this component settles.",
  F25: "Free context, also called residue. Extra detail that is hashed with the record but sits outside the core checks.",
  F26: "Transaction type.",
  F27: "Scheduled date. When an Anticipation expects the payment.",
  F28: "Probability factor. How likely the expected event is.",
  F29: "Artifact references. Digests of the documents or other artifacts attached to the record.",
};

// The four parts of a record, explained the first time each appears in a paragraph.
export const termMeanings: Readonly<Record<string, string>> = {
  Arrangement: "An agreement, such as a contract or a loan.",
  Accrual: "An obligation or amount worked out, such as interest or depreciation.",
  Anticipation: "A schedule: a payment or event that is expected.",
  Action: "A settlement: value actually moving.",
};
