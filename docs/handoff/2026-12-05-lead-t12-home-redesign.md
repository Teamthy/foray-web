# Handoff: 2026-12-05, lead

**Branch:** `feat/t12-home-redesign` · **PR:** none yet · **Task:** home page redesign (owner request)

## Done
- Home rebuilt section by section to the owner's reference screenshots: header with mark and light button, hero with pill, two-line headline (second line boxed) and fading green rules, a strip with a moving row of facts, a 2x3 ruled "How FORAY works" grid, "Who relies on it" with a clickable list and a product window (real Record check, labelled Sample), worked-example tiles linking to the 11 examples, 4 guides and proofs, a 3x2 grid of statement cards, a two-column FAQ, a closing band with rules, and a new footer (mark, about line, three columns, outline wordmark, licence row).
- Copy: the owner asked for short marketing words instead of the full source text. Home items are now `status: "draft"` (new status in `content/types.ts`): rewritten from the source page in each tag, no new facts. `check:source` skips drafts. The licence line and information address stay word-for-word. FAQ answers are short rewrites; `docs/FAQ-DRAFT.md` keeps the exact text. The FAQ now always shows.
- Dark is the default theme. The theme menu moved from the header to the footer.
- Ledger green: new `--signal` token (green). `rule-soft` and `rule-strong` now mix `--signal`. The contrast script and its test follow `--signal` (new pinned values 9.84 light, 8.34 dark).
- Checked: `npm run check`, `npm run test` (26 pass), build. Browser at 1900, 768 and 375 px: dark, one h1, no sideways scroll. Looked at every part of the 1900 px page and the top of the 375 px page.

## Not checked
- Light theme. 768 px by eye. Real phones.

## Next
- Owner compares with the reference and lists tweaks.
- Batch 3 content pages.

## Blocked
- Marvin must approve every draft line and FAQ answer before launch.

## Decisions and doubts
- Not copied from the reference: name, logos, customer logos, testimonials, photos, dashboard numbers. The statement cards are FORAY claims, not customer quotes. The tiles use abstract marks, not brand logos.
- The wordmark is shown in lower case ("foray") to match the reference look. Screen readers hear "FORAY home". Easy to change back.
- Only the hero and closing band keep a minimum height.

## Gaps added to `content/GAPS.md`
- none

## Later the same day

Done:
- The theme control is one icon button in the header. A tap switches light and dark. The dropdown and the "system" choice are gone.
- Content pages no longer show a breadcrumb.
- On phones the hero lines and the example tiles run edge to edge.
- The who section shows one sample invoice card (components/RecordCard.tsx) in place of the record check form. Every value is labelled Sample. The fingerprint is the real SHA-256 of the sample fields.
- The owner asked for every page to be rewritten as short, edited copy. Batch 1 is done in content/rewrite.ts: Companion, Trust model, Proofs, About and Glossary. Hashes and the contact line stay as approved quotes. All other items are drafts for Marvin.
- nav.test now treats a page as built when it has no placeholders.

Next:
- Rewrite the batch 2 pages (docs, implementers, specification, guides, examples). They live on feat/t11-content-2, so that branch should merge first, or this branch should take it in.
- Then the six remaining docs pages and the two long spec pages.

Blocked:
- Marvin must approve all draft copy before launch.

## Every page written

Done:
- The theme button is in the header only. The footer no longer has one.
- feat/t11-content-2 (batch 2) is merged into this branch.
- scripts/make-page-text.mjs now also reads the document pages (specs and integrator docs), which have no site menu. A source script becomes one code block.
- Every route now has text. No placeholders and no "not built" pages remain. GAPS.md says so.
- Edited copy, all drafts for Marvin:
  - content/rewrite.ts: Companion, Trust model, Proofs, About, Glossary, plus the overlay() helper.
  - content/rewrite-docs.ts: Docs, Onboarding, Implementers, Specification.
  - content/rewrite-guides.ts: Guides and the four sector guides, and the Examples index.
  - content/rewrite-examples.ts: the eleven examples. Records, canonical lines, hashes and the observe lists stay word for word.
  - content/rewrite-integrate.ts: Credential guide, Custody receiver guide, Verification walk, Payload example.
  - content/rewrite-specs.ts: API reference, Custody model, Verifier spec. These are normative, so only the opening is rewritten. Their rules stay word for word. Revision history, superseded wording, provenance appendices and contact footers are cut.
- Index cards show the first sentence of each page in place of "[SUMMARY]".
- The licence page has a title.

Next:
- Marvin reviews all draft copy. He should look hardest at the specs decision: rules kept verbatim, history cut.

Blocked:
- Launch waits on Marvin's approval of the drafts.

## Close of session

Done:
- Motion added (tokens in app/tokens.css, rules at the end of app/home.css). All of it is off under reduced motion.
- README links the production site and describes the current status.
- PR #22 is open and watched for CI.

Still open, and not mine to close:
- Marvin: approve every draft item; confirm the specs decision; confirm the Try it address.
- Owner: merge PR #22, then redeploy production; set the repo Website field on GitHub (the proxy refused it); close feat/t11-content-2, which PR #22 contains.
- Owner and DUNIN7: choose the licence for this site's own code. LICENSE still holds the starter notice.
- Heading font is still Outfit. Swap only if the owner names a font with clear rights.

## Motion (T-14, branch feat/t14-motion)

- Scroll reveal and stagger on home sections and content pages. components/Motion.tsx and app/motion.css.
- Dashboard stats count up. Hero ledger drifts. Menus and FAQ answers fade in.
- Reduced motion or no script: nothing is hidden.
- Next: open the PR, merge, deploy to production.

## Fingerprint diagram (T-15)

- components/FlowDiagram.tsx in "How FORAY works": event, record, fingerprint, public entry, and the changed copy that ends in No match.
- Labels in homeUi.flow, drafts for Marvin. Stacks on phones. Boxes reveal in order.

## Old-site gaps closed (T-16)

- Home: new sections The problem, Where to start, and Why it is built this way (protocol, demand, Why Kaspa first). Proof cards cut to three to avoid repeats.
- /proofs links the proof material downloads. /specification links the Batch Anchoring Amendment and the 4.1 spec. /trust-model links the 4.1-era page. All on foray.dunin7.com, each checked to return 200.
- All new copy is draft for Marvin.

## Example icons (T-17)

- The home Worked examples tiles are now one line icon per example, each with its name, linking to that example page. exampleIcons in components/icons.tsx.
- The old generic marks are gone. Guides and proofs tiles dropped (they were not examples).
- Status: pushed on feat/t17-example-icons. Not merged or deployed yet.

## Tile layout restored (T-18)

- Worked examples tiles are back to the original look: 5rem square icon-only tiles, centred rows, same hover. Rows of 4, 3 and 4 so all eleven show. Names are on hover and for screen readers.
- Status: pushed on feat/t18-tile-layout. Not merged or deployed yet.

## Example page details (T-19, from Marvin's Manufacturing review)

- Catalog codes (F7, F23 and so on) show a short meaning on hover, focus or tap, on every page. Meanings are in content/codes.ts, drafts for Marvin.
- Contents links stop below the sticky header, so the heading shows.
- The "readable names" note on all 11 examples now says what they are.
- Both record forms are small resizable text boxes with Copy. The extracted text had glued a label onto the formatted record; stripped in rewrite-examples.ts.
- Not done: the Canonical-bytes SHA-256 heading is a long hash used as a heading and shows in the contents list. Ask Marvin how he wants it shown.
- Status: pushed on feat/t19-example-details. Not merged or deployed yet.

## Units and answers (T-20, from Marvin)

- Rule from Marvin: wherever the reader has to make their own judgement, we give the answer. Every amount on the example pages now has its unit. The manufacturing line now states 47,500 USD expected, 47,500 USD settled, nothing left over.
- Energy PPA states the 1,500 USD remaining. FX spot states the rate as 148.50 JPY per USD. Payroll says what net pay is. Cash sale explains the 12.5 spelling.
- Arrangement, Accrual, Anticipation and Action get a tooltip on first use in each paragraph on example pages (content/codes.ts, drafts for Marvin).
- Open for Marvin: the repo example does not say how 44,166.67 USD interest is worked out (5.30% for 3 days). The day-count basis is not in our sources, so we did not state it.
- Status: pushed on feat/t20-units-and-answers. Not merged or deployed yet.

## T-21: Marvin's site comments

Done (all text is a draft for Marvin, taken from his comments):
- Home quote cards: removed the [Name] and [Role, organisation] lines. Each card keeps its heading label.
- "Real today" now reads "One finance, one decision record."
- "Who relies on it": new text for Compare records, Oversee AI agents, and Speak your sector's language.
- Dashboard sample: the Agent deploy row now shows Anchored, Batch 95, Today 08:50.
- Footer: "tamper-evident records"; the Glossary link appears once (under Understand).
- Footer columns now match the header: Understand, Standard, Docs, Examples, Guides. Five columns on desktop, three on tablet, one on phone.
- US spelling: "organizations" (F5 tooltip), "License" (nav label, page title, footer text, licence paragraph). The route stays /licence so existing links keep working. The licence paragraph is now a draft, not a verbatim quote, because of the spelling change.

Next:
- Marvin: other British spellings remain (authorised, canonicalisation, serialised, reorganisation, Summarised). Ask whether to change them too.
- Open PR, merge, deploy when the owner says so.

## T-22: Kaspa explorer links for the anchors

Done (branch feat/t22-anchor-links, not yet merged):
- The seven 64-character anchor ids on /proofs are now links to explorer.kaspa.org/txs/<id>. Each id was checked against the original page, where every one is an explorer link.
- "Real today" on the home page links the two demonstration records from foray.dunin7.com/proofs: Finance record (Record A, tx 1bd7bfc6...) and Decision record (Record B, tx 375f4468...).

Note for Marvin: the original page calls both records fabricated demonstration exhibits that are really anchored. "Real today" says "real records". Confirm the wording.

Next: open the PR, merge and deploy when the owner says so.

## T-23: Try it, edit a real record (Marvin's idea)

Done (branch feat/t23-tamper-demo, not yet merged):
- New home section "Change one character and watch the fingerprint break", after "The problem".
- Two real records from foray.dunin7.com/proofs (Record A finance, Record B governance) sit in editable text boxes. Their text is copied byte for byte. content/tamper-records.test.ts checks each against the published SHA-256 (5b106984... and 99c28389...).
- The fingerprint is recomputed in the browser (Web Crypto) as you type. Anchored fingerprint is green. The text's fingerprint is green on a match and red with "Alert, alert, alert." on any change. "Restore original" resets. Each record links to its Kaspa anchor.
- Nothing is sent anywhere. Edits stay in the browser.
- Wording note: the chain holds a sealed commitment to the fingerprint (Marvin's Proofs page), not the bare fingerprint. The note under the demo says so.

Next:
- Marvin: confirm the wording, the "Alert, alert, alert." line, and that the demo belongs on the home page.
- The MG-voice branch does not have this section yet.
- Open the PR, merge and deploy when the owner says so.

Also in T-23: the strip chip "Rules under CC BY 4.0" now reads "Free to use with credit (CC BY 4.0)", because a reader asked what CC means. Creative Commons Attribution 4.0 lets anyone use, share and adapt the rules with credit to DUNIN7.

## T-24: Proofs page made simple, technical detail moved

Marvin said the Proofs page looked out of date and should be simpler, with the technical explanation elsewhere.

Done (branch feat/t24-proofs-simple, not yet merged):
- /proofs is now short and plain: what you can check, the live "change a record" demo (the same component as the home page), what it shows and does not show, the AI agent story, and a link to the detail page.
- New page /proofs/technical ("Proofs in detail", in the Docs menu). It keeps everything from the old Proofs page (batched anchors, agent exhibit, downloads) and adds Records A and B: body SHA-256, Kaspa transaction ids (linked), the note about the older wire format, and the two body files.
- scripts/check-source.mjs: /proofs/technical added to the routes with no page of their own (like /licence). Its approved items still quote /proofs.
- pages.test.ts route count 36 to 37.

Next:
- Marvin: read the new /proofs wording. The "made up" and "real anchors" wording is from his own page.
- Open the PR, merge and deploy when the owner says so.

## T-26 Content audit, sign-off and Batch 1 (2026-12-06)

- Audit of the main site is in a Claude Doc, "FORAY Website Content Audit (main site)". On current main: 36 pages, 1,145 items, 559 approved (verbatim source), 586 draft, none placeholder. (The first audit counted a slightly older branch.)
- Marvin approved all rewritten copy on every page (relayed by the owner, 2026-12-06).
- New status "signed-off" (content/types.ts). The approval covers the text as it stood on 2026-12-06: content/signoff-baseline.ts holds a fingerprint of each approved item (586). content/pages.ts serves an item as "signed-off" only if its text still matches. Changed or new copy stays "draft" until Marvin approves it and someone runs `npm run signoff` (all pages, or `npm run signoff -- /route`). Run it only for approved text.
- Batch 1 (Home, Companion, About, Proofs, Trust model) edits, all now "draft" and awaiting Marvin:
  - Home: "It stays tied to its maker for good." now ends at "maker." (removes a forever claim). who-4 now says "Finance, defense, manufacturing and energy records" (matches About and the Guides). ex-title now "Worked business records, in one common form." (the examples are generated, not real).
  - Companion: "The anchor is permanent." now "The anchor stays on the public chain." Heading "Old records verify forever" now "Old records still verify". Removed "and always will".
  - Trust model: "writes a permanent entry" now "writes an entry".
  - About and Proofs: no change needed.
- Left alone on purpose, waiting on Marvin: "real records" on Home (tamper-sub, proof-6 "Real today", start-3) against the Proofs page, which says names and amounts are made up. About p3 "real, verified records". These need his answer on real vs demonstration.
- Batch 2 is next (Glossary, License, Guides). The four Guides still say "The anchor is permanent."

### Batch 2: Glossary, License, Guides (2026-12-06)

All changed items are "draft" and await Marvin (16 items: 6 changed, 5 new glossary or license lines, 4 guide edits and one guides index line).
- Glossary: "Anchor" no longer says "permanent". "Mainnet" now ends "real, not a test" in place of "real and permanent". New entries: 4A (the four parts), PASS, Tamper-evident. These terms are used on the plain pages but were missing.
- License: added a plain-terms line (copy, share and build on the rules with credit, say if changed) and a line saying what CC and BY mean. This answers Marvin's earlier "What is CC?" comment.
- Guides: "The anchor is permanent." is now "The anchor stays on the public chain." in all four guides. Energy: "Old records stay checkable for good." is now "Old records stay checkable." Guides index, Financial services: "Every cent lands where it should." is now "A settlement's parts must add up to the total, to the cent." (the old line sounded like FORAY checks the money, which it does not).
- Not changed: the approved source sentences inside the guides. Batch 3 is next: Docs index, Implementers, Onboarding, Client credentials, Custody receiver.

### Batch 3: developer entry points (2026-12-06)

Docs index, Implementers, Onboarding, Client credentials and Custody receiver. Most of this text was already plain and accurate. Four items changed, all "draft" and awaiting Marvin:
- Docs index: "still accepted for good" is now "still accepted".
- Onboarding step 6: "Acknowledgment is permanent." is now "Acknowledgment cannot be undone."
- Onboarding step 7: "evidence anyone can check, for good, without asking anyone" is now "evidence anyone can check without asking anyone".
- Home strip (found while checking pricing): "Nothing to buy." is now "The rules are free to use." Onboarding says anchoring is a paid service, so "Nothing to buy" was not accurate. Marvin to confirm the wording and how he wants pricing described.
- Left alone on purpose: "for good" and "permanent" where they describe deleting FORAY's copy after acknowledgment, or a chain entry that stays on the chain. Those are accurate. Implementers, Client credentials and Custody receiver needed no change.
- Batch 4 is next: Examples index and the 11 example pages.

### Batch 4: Examples (2026-12-06)

Examples index and the 11 example pages. No copy change was needed, so nothing new goes to Marvin from this batch.
- All 11 pages have the same structure: scenario, how FORAY models it, the record, the canonical form and hash, and the validator result. Each carries the notice that it is a teaching example made by the generator, not anchored, with made-up parties, amounts and dates.
- No "permanent", "forever", "for good", "always" or "real" claims in the draft text. The few hits for "never" and "prove" are accurate (for example "a code is never read without its vocabulary").
- Page titles are Marvin's source text in title case. Left as they are.
- The Home heading that said "Real business records" was fixed in Batch 1. It now matches these pages.
- Batch 5 is next: Specification, Custody model, Verifier and API reference. These are Marvin's approved source text, so the plan is to list wording points for him, not edit.

### Batch 5: source pages (2026-12-06)

Specification, Custody model, Verifier and API reference are Marvin's approved source text. Not edited. A list of wording points for him is in the audit doc ("Batch 5: wording points for Marvin"):
1. Mixed spelling: 41 US "-ize" forms and 6 British "-ise" forms (authorised, authorises, canonicalisation, serialised, reorganisation). Suggest US.
2. "LICENCE" label on the Specification page. Suggest "LICENSE".
3. "The anchor is permanent" and "permanently mute" in the Custody model. Suggest matching the Companion and Guides.
4 to 6. "kept forever", "irrevocably", "permanently illegal", "permanent legacy arm" and "permanently" about deletion of FORAY's copy: keep, they are accurate technical statements.
- One edit of our own: Specification "Older formats stay accepted for good" is now "Older formats stay accepted" (draft, awaiting Marvin).
- If Marvin approves points 1 to 3, edit the source text in content/page-text.ts and content/source/*.txt together so check:source still passes.
- Next: Finish pass (site-wide US spelling, a short voice guide, final count of signed-off items).
