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
