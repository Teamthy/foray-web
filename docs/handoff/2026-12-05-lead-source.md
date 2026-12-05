# Handoff: 2026-12-05, lead (site source text)

**Branch:** `content/site-source`

## Done
- The owner approved committing the current site's text. 35 pages are saved in `content/source/`, one file per route, plus `MANIFEST.json` (route, source URL, capture date, SHA-256) and a README with the provenance and rules.
- `scripts/check-source.mjs` (`npm run check:source`, also in CI and in `npm run check`):
  - fails if any saved file changes;
  - fails if a route in `content/pages.ts` has no source file (`/licence` is exempt, its words are the home page footer);
  - fails if an item marked `approved` is not a word-for-word quote of its source page (whitespace is collapsed, nothing else).
- Tested by hand: a changed file fails; an invented sentence marked approved fails; a real sentence with different spacing passes. `content/source.test.ts` runs the check in the test suite.
- Docs updated: README, master brief, builder prompt, build plan T-05 row, `content/GAPS.md`.

## Not done
- Older doc and spec versions, the 4.1 pages and screenshots are not copied. They are archive.
- No page was filled yet. That is the builder's next work.

## Next for the builder
- After T-07b merges and T-08 templates exist, fill pages from `content/source/`, home first. Mark an item `approved` only when it is a word-for-word quote. Keep `[BRACKET]` where the source has no words.
- Where the old pages contradict each other (wire 4.2 against 4.3, `foray_currency` against `foray_asset`), do not choose. Add the case to `content/GAPS.md` for Marvin.

## Blocked
- Marvin must approve each claim before the public launch.
- The licence for this site's code is still undecided.
