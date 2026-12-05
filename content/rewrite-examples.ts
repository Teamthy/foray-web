import type { PageContent } from "./types.ts";
import { pageText } from "./page-text.ts";
import { overlay } from "./rewrite.ts";

// Edited copy for the eleven worked examples. Drafts for Marvin. The records, canonical
// lines, hashes and the "what to observe" lists stay word for word.
function example(route: string, sub: string, scenario: string, model: string[], observe: [string, string][] = []): PageContent {
  const base = pageText[route];
  const idOf = (test: (text: string) => boolean) => base.find((item) => test(item.text))?.id;
  const at = (id: string | undefined) => base.findIndex((item) => item.id === id);
  const scenarioAt = at(idOf((t) => t === "The scenario"));
  const modelAt = at(idOf((t) => t === "How FORAY models it"));
  const observeAt = at(idOf((t) => t.startsWith("What to observe")));
  const edits: Record<string, string | null> = {};
  edits.p1 = sub;
  edits[base[scenarioAt + 1].id] = scenario;
  const modelIds = base.slice(modelAt + 1, observeAt).map((item) => item.id);
  modelIds.forEach((id, i) => { edits[id] = model[i] ?? null; });
  if (model.length > modelIds.length) throw new Error(`Too many model paragraphs for ${route}`);
  edits[idOf((t) => t.startsWith("Wire 4.3 record"))!] = "The record (wire 4.3)";
  // The extracted page text glues the next label onto the end of the formatted record. Drop it.
  const label = "\nCanonical form — the hashed bytes";
  const json = base.find((item) => item.text.startsWith("{\n") && item.text.endsWith(label));
  if (json) edits[json.id] = json.text.slice(0, -label.length);
  edits[idOf((t) => t.startsWith("This record is a teaching example"))!] = "A teaching example made by the FORAY generator, not by hand. It has not been anchored, and the anchor fields are placeholders. Parties, amounts and dates are made up. Every key in the record is a catalog code, such as F7. In the explanation above we also gave each code a plain name, such as amount, so you can follow along. Those names are only for reading. The record and the bytes that get hashed contain the codes alone.";
  edits[idOf((t) => t.startsWith("The canonical byte form"))!] = "The canonical form is one line: coded keys in number order, envelope keys in their set order, one spelling per number. The hash below is over exactly these bytes. Paste the line into any SHA-256 tool to reproduce it.";
  edits[idOf((t) => t.startsWith("Validated against"))!] = "Checked by the FORAY 4.3 validator: 0 errors, 0 warnings.";
  const obs = base.find((item) => item.text.startsWith("What to observe"));
  if (obs) {
    let text = obs.text;
    for (const [from, to] of observe) { if (!text.includes(from)) throw new Error(`Missing in ${route}: ${from}`); text = text.replace(from, to); }
    if (observe.length) edits[obs.id] = text;
  } else if (observe.length) throw new Error(`No observe list in ${route}`);
  edits[idOf((t) => t === "All examples" || t.startsWith("All examples\n"))!] = null;
  return overlay(base, edits);
}

export const rewriteExamples: Readonly<Record<string, PageContent>> = {
  "/examples/cash-sale": example("/examples/cash-sale",
    "A walk-in sale. No contract, no receivable, one component.",
    "A customer buys coffee at Corner Cafe LLC and pays 12.50 USD in cash. No contract, no credit, no invoice. Value settles the moment it moves.",
    ["Any component can start a record. A cash sale is only a settlement, so the record has one Action. The other three arrays are present but empty, because all four are required.",
      "The Action carries the settled amount (F9) and status (F15). The transaction's amount (F7) and asset type (F8) sit at the top, and the Action inherits the asset type from there. Nothing is copied down. The asset type is written SCHEME:CODE, here ISO4217:USD, so a code is never read without its vocabulary."],
    [["Whole-dollar values are spelled as bare integers on the wire — 12.5, never 12.50 — the canonical decimal spelling.", "Numbers are written in their shortest form on the wire: 12.5, never 12.50. This is the canonical decimal spelling."]]),

  "/examples/depreciation": example("/examples/depreciation",
    "Month-end depreciation with a formula and no payment.",
    "Granite Peak Fabrication Inc closes July 2026 and records 1,041.67 USD of straight-line depreciation on a CNC mill. Nobody is paid. This is recognition, not settlement.",
    ["The record is a single Accrual. Its formula block holds the method (F17), a salted formula identifier (F18), the named inputs (F19) and the output (F20). The period covered sits on the element as start (F13) and end (F14).",
      "The formula identifier proves the declared formula was fixed when the record was made, and still is years later."]),

  "/examples/batch-payment": example("/examples/batch-payment",
    "One payment clears two invoices, attributed exactly.",
    "Bluefield Grocers LLC pays Meridian Supply Co one wire of 3,500 USD for two open invoices, one of 1,250.75 USD and one of 2,249.25 USD.",
    ["The Action settles both Anticipations and splits the amount between them in its allocations (F21). Each entry names its target, an amount and an asset type. The entries must equal the settled amount (F9) exactly: 1,250.75 USD + 2,249.25 USD = 3,500 USD. No tolerance, no rounding."]),

  "/examples/auto-loan": example("/examples/auto-loan",
    "A full four-part chain with two payments.",
    "Auto Finance Co makes a 60-month, 4.5% APR loan of 25,000 USD. It pays out the loan, accrues 95.89 USD of first-month interest, expects a first payment of 466.08 USD and receives it on time.",
    ["The Arrangement holds the loan agreement: parties (F5), start date (F11) and amount (F7). Rate, term and monthly payment sit in the element's F25. The Accrual works out month-one interest. The Anticipation expects the payment, with its date (F27) and probability (F28). Two Actions record the payout and the payment received, which allocates to the Anticipation it settles."],
    [["a stated remaining balance of 0.", "a stated remaining balance of 0 USD."]]),

  "/examples/energy-p-p-a": example("/examples/energy-p-p-a",
    "A term agreement, two accruals and a partial payment after curtailment.",
    "Under a 20-year power purchase agreement, Desert Sun Solar LLC generated 4,500 MWh in January 2026. Grid curtailment cut the expected 157,500 USD settlement to 156,000 USD.",
    ["The Arrangement holds the agreement with its start date (F11) and its end as period end (F14). Two Accruals record metered generation and the renewable energy credits, each with its own formula. The payment allocates 156,000 USD against the 157,500 USD expected, as a partial allocation. That leaves 1,500 USD remaining. The curtailment reason sits in F25."]),

  "/examples/fx-spot": example("/examples/fx-spot",
    "Two legs, two currencies, and an exact zero-decimal yen allocation.",
    "GlobalTrade Capital LLC buys 10,000,000 USD for 1,485,000,000 JPY at a rate of 148.50 JPY per USD, settling in two days in two legs: USD via CHIPS and JPY via BOJ-NET.",
    ["The transaction's asset type (F8) is ISO4217:USD. The yen elements, the payable Accrual and the JPY leg, carry their own F8 where the currency differs. The yen allocation adds up in whole yen. Exact comparison needs no special case for currencies without decimals.",
      "Execution details, settlement instructions and mark-to-market context sit in F25: present and hashed, but outside core validation."]),

  "/examples/manufacturing": example("/examples/manufacturing",
    "Three cost accruals rolled into one completion and an inventory transfer.",
    "Precision Parts Manufacturing runs work order WO-2026-500: 500 widget assemblies for AutoTech Industries. Materials (25,000 USD), labor (18,200 USD) and overhead (4,300 USD) add up to 47,500 USD, the expected transfer to finished goods.",
    ["Each cost pool is its own Accrual with its own formula. The completion Anticipation points at all three through F23. The inventory transfer Action settles it in full. It has no payment method, because F16 is optional and an internal transfer has none."],
    [["The transfer Action allocates the full 47,500 against the completion expectation, exactly.", "The transfer Action allocates the full 47,500 USD against the completion expectation, exactly: 47,500 USD expected, 47,500 USD settled, nothing left over."]]),

  "/examples/overnight-repo": example("/examples/overnight-repo",
    "Secured funding with a settlement exact to eleven digits.",
    "Pinnacle Securities LLC borrows 100,000,000 USD against US Treasury collateral at 5.30% over a 3-day weekend. At maturity it repays 100,044,166.67 USD, principal plus 44,166.67 USD interest, and gets its collateral back.",
    ["The Arrangement holds the repo agreement with its start (F11) and maturity (F14). Collateral, haircut and the tri-party agent sit in F25. Two Accruals hold the interest and the end-of-day collateral mark. The closing Action settles 100,044,166.67 USD against the expected 100,044,166.67 USD, compared exactly. The wire allows up to 15 significant digits."]),

  "/examples/salesforce-opportunity": example("/examples/salesforce-opportunity",
    "From closed-won to cash. The source system's key rides in F2.",
    "CloudTech Solutions closes a three-year, 125,000 USD platform deal in Salesforce. It moves from closed-won through contract, invoice and a received payment.",
    ["The record comes from an outside system, so its source reference (F2) holds the Salesforce opportunity id as is, separate from the record's own id (F1). F2 is the join key back to the source.",
      "Two Arrangements (opportunity and quote), an ASC 606 revenue Accrual, a payment Anticipation and three Actions: contract signing (settled amount 0 USD, since signing moves no money), invoicing, and the payment received, allocated in full."]),

  "/examples/governance-agent-activity": example("/examples/governance-agent-activity",
    "An AI agent's authority, policy check, expected action and act.",
    "Done In Seven LLC gives a deployment agent authority for one release window, checks its release policy, expects a deploy inside the window, and records the deploy with a passing verdict.",
    ["Governance uses the same four parts with no special fields. The grant of authority is an Arrangement. The policy check is an Accrual whose formula block records the checks that ran. The expected deploy is an Anticipation. The deploy is an Action, with its verdict in F15. The grant's artifact is a digest in F29.",
      "Nothing here has a money value, so the required amounts (F7 and F9) are 0. That is the honest value, not a gap.",
      "Why an amount at all? A commitment can carry a measure, such as a 50,000 USD approval ceiling. Where there is no measure, 0 says nothing was measured. How the catalog defines that measure for each family of transaction types is still open."]),

  "/examples/payroll": example("/examples/payroll",
    "A payment with a sealed record owner.",
    "A payroll run pays an employee 8,642.31 USD net, which is the pay after deductions. The employer and employee identities are salted. The gross-to-net calculation is declared in the formula block.",
    ["The record owner (F3) is in salted form: sha256: followed by 64 lowercase hex characters. The same digest is the employer's party name. With the salt, the holder can prove who it is. Without it, the record reveals nothing.",
      "Free context (F25) appears in both places it is allowed: the transaction, holding a compliance flag and payroll-run context, and the element. Nowhere else is legal."]),
};
