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

## T-25: Logo and favicon

The favicon was a gray placeholder square. New brand mark and favicon (branch feat/t25-logo-favicon, not yet merged).

- The mark: a 4A tile, redrawn from the owner's reference image. A square, a bar near the left edge, and a bold 4A cut out of it. 4A are the four kinds of record parts. Black and white only. The reference used teal; if the owner wants teal, change the bar and letters in scripts/make-brand.py and the --accent token. On the site it follows the text colour; in the files it is white on black or black on white.
- Wordmark: Outfit SemiBold (SIL Open Font License), converted to outlines in the logo files.
- Favicon: app/icon.svg (dark rounded square), app/favicon.ico (16, 32, 48) and app/apple-icon.png (180).
- Logo files in public/brand/: foray-logo.svg and foray-logo-dark.svg (mark plus name), foray-mark.svg and foray-mark-dark.svg (mark only), foray-icon.svg.
- The header and footer logo now show the mark beside the name (components/Logo.tsx).
- scripts/make-brand.py rebuilds the SVG files (needs fonttools). The PNG and ICO files were made from the SVG with a browser and Pillow.
- Ideas tried and dropped: a pixel-grid "f" (read as a "T"), a plain rounded "f" with a dot (generic), a ringed "f", and fingerprint ridges (replaced by the 4A tile on request).

Next: Marvin approves the mark. If he wants a different idea, the script makes a new one quickly.

Also in T-25: the whole site is now black and white (owner's choice).
- app/tokens.css: accent and signal are black on light and white on dark. All greys are neutral. Background is pure white in light, pure black in dark.
- The red in the fingerprint diagram, the caution callout and the status badges is now black and white.
- Green and red remain only inside the "change a record" demo (.tamper), because Marvin asked for a green match and a red alert. To remove them too, set --ok and --bad to the text colour; one line each in app/tokens.css.
- contrast.test.ts expected ratios updated (7.37 light, 5.74 dark) because they were measured with the old green.
- Checked 15 pages in both themes: no coloured element outside the demo.
