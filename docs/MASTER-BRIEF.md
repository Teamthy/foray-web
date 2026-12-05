# Master brief for the builder agent

**Version:** v0.1 · 5 December 2026. Read this first, every session.

## What you are building

The FORAY website: 36 routed pages, Next.js 16, hosted on Vercel, dark and light themes. It is a rebuild of the current FORAY site. The words are the current site's words, kept as they are. The look is ours, set in `docs/DESIGN-SPEC.md`.

You write most of the code. The lead agent writes the spec and reviews every pull request. The human owner decides taste. Marvin Percival (DUNIN7) owns the FORAY facts.

## Start of every session

1. `git fetch origin && git switch main && git pull --ff-only`
2. Read the newest file in `docs/handoff/`. It says what is done, what is next and what is blocked.
3. Read, in this order: this file, `docs/DESIGN-SPEC.md`, `docs/LAYOUT-WIREFRAMES.md`, `docs/BUILD-PLAN.md`, and your task card in `BUILD-PLAN.md`.
4. Read the guide in `node_modules/next/dist/docs/` before using any Next.js API you are not sure of. This is not the Next.js you remember.
5. New branch for the task: `git switch -c <type>/<short-name>`. One task, one branch.

## Source of truth, in order

1. `docs/DESIGN-SPEC.md` for look, tokens, type, spacing, components, themes.
2. `docs/LAYOUT-WIREFRAMES.md` for where things sit on each page type.
3. `docs/BUILD-PLAN.md` for pages, order and tasks.
4. `content/` for words. Never type page words into a component.

If two of these disagree, stop and ask the lead agent. Do not pick one.

## How you avoid drift

- **Tokens only.** Every colour, font size, space and radius comes from `app/tokens.css`. No hex codes, no pixel values for colour or type outside that file. The lint rule fails the build if you break this.
- **Components first.** Build a piece once in `components/`, show all its states on `/design-system`, then use it. Never restyle a piece on a page.
- **Templates, not pages.** Each page uses one of the six templates in the spec. Do not invent a seventh. If a page needs one, ask.
- **Words are not yours.** Copy comes from the stored source text in `content/source/` with a source tag. Never edit those files. `npm run check:source` fails if a file changes or if an approved item is not a word-for-word quote. You do not rewrite, shorten or improve it. A gap stays as a visible `[BRACKET]` and goes in `content/GAPS.md`.
- **Check against the spec, not memory.** Before you say a component is done, open the spec row for it and tick each value: size, padding, radius, states, both themes.
- **Screenshots decide.** Take the page at 375, 768 and 1440 px in light and dark. Compare with the baseline. A difference you did not intend is a bug.
- **No outside references.** Do not name, link or copy any other site, template or image in code, comments, filenames or commits.

## Rules that never bend

- No gradients, glow, glass, emoji, sparkle icons, stock photos, fake testimonials or invented numbers.
- No new dependency unless the lead agent approves it in the task. Fonts load through `next/font`. No external scripts.
- Pages are server components. Client code only for the theme switch, the mobile and desktop menus, tabs, table of contents, the shared copy control used by code blocks and fingerprints, and the RecordCheck demo (spec 6.1).
- Accessibility: one h1 per page, skip link, visible focus, 44 px targets, no horizontal scroll at 360 px, `prefers-reduced-motion` respected.
- Never call FORAY's anchor route from dev, tests or CI. The free validator and reads are allowed.
- No secrets in code, tests, logs or chat. Never invent a fingerprint, transaction ID or API response and present it as real. A sample is allowed only when labelled as a sample.
- Never commit to `main`. Never force-push or rewrite pushed history. Never merge your own pull request.
- Do not publish or copy anything from the Stele test kit or its results. It is private.

## End of every session

1. `npm run build` and `npm run lint` pass. Tests pass. Screenshots taken for any page you touched.
2. Push the branch. Open a pull request that says what changed, which task it covers, how you checked it, and what you were unsure of.
3. Write the handoff note `docs/handoff/YYYY-MM-DD-builder.md` from `docs/handoff/TEMPLATE.md`. Do this every session, even if you got little done.

## Task order

T-03 replace the starter's instructions (done in this branch) · T-04 CI (build, lint, token lint, contrast check) · T-05 content model and `content/GAPS.md` · T-06 layout shell (header, footer, theme switch) · T-07 component library and `/design-system` · T-08 page templates · T-09 home page · T-10 route test for all 36 routes.

Do not start a task before the one it depends on has merged.

## Leftovers from the starter to remove

- `studio/` and every mention of the starter's author or studio.
- The starter's pages (about, services, contact) and `app/directions` if present.
- `BRAND.md`, `DESIGN.md`, `FRAMEWORK.md`, `prompts/`, `skills/my-brand/`, `references/`, `taste/`: replace or delete as each task reaches them. Do not leave workshop wording in the shipped site.
