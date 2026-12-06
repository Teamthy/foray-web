# 2026-12-06: MG voice site (separate, never merged)

Marvin asked for the site run through the MG method as a separate, unique site, kept apart from the real one.

## How it is kept separate
- Branch: `voice/mg`. It is never merged to `main` and never deployed to production.
- Deployed only as a Vercel preview. The page is set to noindex.
- The real site on `main` is not touched.

## Rewritten (drafts for Marvin, facts unchanged)
- Home: hero subhead, The problem (invented bookkeeper scene, labeled), how it works (wax seal, labeled as an analogy), who relies on it, why it is built this way, proof cards, closing line.
- Companion, trust model, proofs, about: headings turned into the reader's questions, a few openings reworked.
- Four guides and their headings.
- "Permanent" and "guarantees" removed from these pages (do-not-say list).

## Left plain on purpose
Specification, custody model, verifier, docs, API reference, implementers, glossary, the 11 worked examples, and the footer. Exact wording matters there.

## Open
- The closing line does not claim a "match break" demo in Try it. Marvin to confirm the tool does that before we add it.
- "Real today" now links the two records from foray.dunin7.com/proofs (Record A finance, tx 1bd7bfc6..., Record B governance, tx 375f4468...). The page calls both "fabricated" demonstration exhibits, so the card says the contents are made up and the anchors are real. Marvin to confirm that wording.
- Try it: the page checks a record's format against the live validator and has a "Check an anchor" tab. It does not say it shows a match breaking. The closing line stays without that claim until Marvin confirms.
- Glossary still says "permanent" in two entries.
