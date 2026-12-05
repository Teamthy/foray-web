# Handoff: 2026-12-05, lead

**Branch:** `feat/t10-content-1` · **PR:** none yet · **Task:** wave 5, batch 1

## Done
- Five pages now carry their full saved text: `/companion`, `/trust-model`, `/proofs`, `/about`, `/glossary`. 136 items, each a word-for-word quote of `content/source/`. `check:source` passes (192 approved items in all).
- `scripts/make-page-text.mjs` makes `content/page-text.ts` from the saved pages. Run it again for more routes: `node scripts/make-page-text.mjs /route ...` (list every route, it rewrites the file).
- Built pages no longer opt out of indexing. Their "page not built" and title/body rows are gone from `content/GAPS.md`. `content/nav.test.ts` now expects those only for pages still holding placeholders.
- Title band on content pages is 40svh (`--band-min-height`), not a full screen, so the words show on first view. The home sections stay one screen tall.
- Body paragraphs keep line breaks (`white-space: pre-line`).
- Checked: `npm run check`, `npm run test` (26 pass), build. Browser at 375, 768, 1440 px: all five pages return 200, one h1, no sideways scroll. Looked at `/trust-model` at 1440 px only.

## Not checked
- Dark theme and phone screenshots of these pages. Dark was not opened at all.
- Real phones.

## Next
- Batch 2: `/docs`, `/docs/onboarding`, `/implementers`, `/specification`, `/guides` and the four guide pages, `/examples` and its pages. Code, tables and lists in those pages need real components (CodeBlock, Table), not plain paragraphs. The generator treats every block as text.
- `/specs/custody-model` and `/specs/verifier` are very long (12k and 17k words). Plan them on their own.

## Blocked
- Marvin: approve each claim before launch.

## Decisions and doubts
- The generator guesses headings from short lines with no final punctuation, and labels from short capitals. Check the headings in each page.
- Multi-line blocks (the home diagram on `/companion`, the whole term list on `/glossary`) show as one paragraph with line breaks. They read flat. A proper diagram and a glossary list need components.
- The old title band height was a spec choice; this one change departs from the "every section one screen" rule for content pages only. Say if you want it back.

## Gaps added to `content/GAPS.md`
- none
