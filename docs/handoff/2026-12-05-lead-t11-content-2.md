# Handoff: 2026-12-05, lead

**Branch:** `feat/t11-content-2` · **PR:** none yet · **Task:** wave 5, batch 2

## Done
- 21 more pages carry their saved text: `/docs`, `/docs/onboarding`, `/implementers`, `/specification`, `/guides` and its four guides, `/examples` and its eleven examples. 26 pages in all now. `check:source`: 652 approved items quoted.
- New item kinds `code` and `table`. The generator marks a block as code when it is a JSON object or array, and as a table when every line has tabs. `RoutePage` shows them with `CodeBlock` and `Table` (a table is captioned by the heading above it).
- Example pages with a code block use the article layout. The sample-record side panel shows only on example pages with no code.
- Fixes found in the browser: hash headings no longer push the page wider (`overflow-wrap: anywhere`), and `.page-body` can shrink (`min-width: 0`).
- Test change: an approved item may hold brackets (code, arrays). It may not look like a `[PLACEHOLDER]`.
- Vercel: `main` (with PR #21) was redeployed to production and is READY (`dpl_36p384tBsX7z3Hi6XpGPB3FwQdPX`). This batch is not deployed.
- Checked: `npm run check`, `npm run test` (26 pass), build. Browser: 21 pages at 375, 768, 1440 px, all 200, one h1, no sideways scroll, no "not built" hint. Looked at `/examples/cash-sale` at 1440 px and 375 px, not the others.

## Not checked
- Dark theme. Real phones.
- A JSON block with a blank line inside would split into pieces. None was found, but I did not check all eleven records by eye.
- The tables on `/docs` were counted, not looked at.

## Next
- Batch 3: `/docs/api-reference`, `/docs/client-credentials`, `/docs/custody-receiver`, `/docs/custody-payload-example`, `/docs/custody-receiver-example`, `/docs/auditor-verification-walk`. Then the two long spec pages (12k and 17k words) on their own plan.
- Then the legal pages, if they have source text.

## Blocked
- Marvin: approve each claim before launch.

## Decisions and doubts
- Heading guesses can be wrong. One example: "Canonical-bytes SHA-256: <hash>" became a heading, so it also shows in the contents list. Left as is because it is the saved text.
- The "Read the guide" and "Read" link lines on the index pages are plain paragraphs, not links. They need link cards.

## Gaps added to `content/GAPS.md`
- none
