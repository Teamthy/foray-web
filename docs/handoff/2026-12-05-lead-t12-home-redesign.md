# Handoff: 2026-12-05, lead

**Branch:** `feat/t12-home-redesign` · **PR:** none yet · **Task:** home page redesign (owner request)

## Done
- Home page rebuilt to match the reference screenshots the owner pasted: dark page, dashed frame with edge markers, fading green ledger rules in the hero and the closing band, a pill label over a light-weight headline with its last clause in a dashed box, a light filled button and a dark outlined one, centred "- LABEL" headings, dashed ruled grids, two-column bands, a rounded panel for the Record check, a two-column FAQ, and a footer with the outline wordmark.
- Dark is now the default theme (`app/layout.tsx`, `components/ThemeSwitch.tsx`). A stored choice of light or system still works.
- Dark tokens are darker (`app/tokens.css`). New home tokens are in the same file. Contrast still passes. The pinned dark number in `content/contrast.test.ts` changed from 5.78 to 6.14.
- Header "Try it" button is now light on dark (inverted), site-wide. Header and footer rules are dashed.
- The footer now shows the real licence line and information address, quoted from the home source (`content/home.ts`, `content/pages.ts`). The `/licence` body is filled. Its title is still a placeholder.
- Files: `app/page.tsx`, `app/home.css`, `components/HomeSection.tsx` (HomeSection, HomeHead, HomeGrid), `components/icons.tsx` (new line icons).
- Checked: `npm run check`, `npm run test` (26 pass), build. Browser at 1900, 768 and 375 px: dark, no sideways scroll, one h1. Looked at the 1900 px hero, the full 1900 px page in two views, and the 375 px hero.

## Not checked
- Light theme on the new home. Real phones.
- 768 px was measured, not looked at.

## Next
- Owner reviews the look against the reference. Likely tweaks: spacing, the footer columns, a proper link-card row for "Where to start".
- Batch 3 content pages (see `2026-12-05-lead-t11-content-2.md`).

## Blocked
- Marvin: approve each claim before launch.

## Decisions and doubts
- Only the hero and the closing band keep a minimum height. The other bands size to their content, as in the reference. This replaces the earlier rule that every home section is one screen tall.
- Not copied from the reference: its name, logo, customer logos, testimonials, photos and sample dashboard. The repo rule forbids naming or copying outside sites, and the facts rule forbids invented customers or quotes. Those slots hold real FORAY text instead: the start links in the strip, the anchor statements in the three-cell grid, and the Record check in the panel.
- Fonts and colours are the site's own tokens (Outfit, Inter, teal accent), so this matches the layout and feel, not the reference's exact typeface or green.

## Gaps added to `content/GAPS.md`
- none (two footer rows removed)
