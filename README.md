# FORAY website

The website for FORAY, an open protocol for tamper-evident transaction evidence, published by DUNIN7.

This repo is the rebuild of the current site at foray.dunin7.com. The words stay the current site's words. The design and the code are new.

**Live site (Vercel production):** https://foray-web-eight.vercel.app

**Status:** built, awaiting approval. Every route has its page and text. The home page, the FAQ and the rewritten page copy are drafts (`content/rewrite*.ts`, `content/home.ts`, `content/faq.ts`) that Marvin approves before launch. See `docs/BUILD-PLAN.md` and the newest note in `docs/handoff/`.

## What it is built with

- Next.js 16 (App Router), React 19, TypeScript
- Plain CSS with design tokens in `app/tokens.css`. No CSS framework, no UI library.
- Fonts bundled with the site through `next/font`: Outfit, Inter and JetBrains Mono. No external requests.
- Node's built-in test runner. No test dependency.
- Hosting: Vercel, for now.
- Light and dark themes, from the same tokens.

## Run it

You need Node 22 and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Make the production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint the code |
| `npm run typecheck` | Check the types |
| `npm run check:tokens` | Fail on colours or font names outside `app/tokens.css` |
| `npm run check:contrast` | Check text contrast for both themes |
| `npm run check:links` | Fail on internal links with no matching route |
| `npm run check:source` | Fail if the saved site text changed, or an approved item is not a word-for-word quote |
| `npm run check` | Run all of the checks above, except the build |
| `npm run test` | Run the tests |

CI runs lint, typecheck, the three checks, the tests and the build on every pull request. Before you push, run `npm run check`, `npm run test` and `npm run build`.

## Where things are

| What | Where |
|---|---|
| Colours, fonts, sizes, spacing | `app/tokens.css` |
| Layout and component styles | `app/globals.css`, `app/shell.css`, `app/components.css` |
| Pages (37 routes) | `app/` |
| Shared components | `components/` |
| All page words, navigation and gaps | `content/` (edited drafts in `content/rewrite*.ts`) |
| The saved text of the current site (read only) | `content/source/` |
| Open content gaps | `content/GAPS.md` |
| The component showcase (not indexed) | `/design-system` |
| Checks run by CI | `scripts/` |

## The documents

Read these in order before changing anything.

1. `docs/MASTER-BRIEF.md`: how to work in this repo
2. `docs/DESIGN-SPEC.md`: the look, tokens, type, grid, components and home page sections
3. `docs/LAYOUT-WIREFRAMES.md`: where things sit on each page type
4. `docs/BUILD-PLAN.md`: the sitemap, the task cards and the quality gates
5. `docs/FAQ-DRAFT.md`: the FAQ, in the current site's own words
6. `docs/handoff/`: the newest note says where the last session stopped

`docs/BUILDER-PROMPT.md` is the starting prompt for the builder agent.

## How we work

Two agents and a human owner build this site.

- The **lead agent** writes the specs and reviews every pull request.
- The **builder agent** writes most of the code.
- The **human owner** decides taste and merges pull requests.
- **Marvin Percival** at DUNIN7 owns the FORAY facts and approves the claims.

Rules that apply to everyone:

- One task, one branch, one pull request. Never commit to `main`.
- Never force-push or rewrite pushed history. Never merge your own pull request.
- Every session ends with a handoff note in `docs/handoff/`, from `docs/handoff/TEMPLATE.md`. Write it even when little got done.
- Colours, sizes and fonts come from `app/tokens.css` only.
- Page words come from `content/`, with a source tag on every claim. Edited copy is marked "draft" until Marvin approves it. A missing fact stays a visible `[BRACKET]` and goes in `content/GAPS.md`. Never invent facts, numbers, prices, customers or testimonials.
- Anything shown as an example is labelled "Sample".
- Never call FORAY's anchor route from development, tests or CI. Reads and the free validator are allowed.
- No secrets in code, tests, logs or chat.
- No outside site, template or image is named, linked or copied anywhere in the repo.
- Read the matching guide in `node_modules/next/dist/docs/` before using a Next.js API you are not sure of.

## Words and licence

The site's words belong to DUNIN7. The text of the current site is saved in `content/source/`, by the owner's decision of 5 December 2026, as the one source for every page. Do not edit it. `npm run check:source` guards it. The FORAY rules (the specification, the wire 4.3 schema and the generator skill) are published under the Creative Commons Attribution 4.0 licence (CC BY 4.0). The code of DUNIN7's validator and anchoring service is DUNIN7's, all rights reserved.

The licence for this website's own code is not decided yet. `LICENSE` still holds the notice that arrived with the starter this repo began from. The owner and DUNIN7 should settle it before launch.

## Contact

FORAY information: foray@dunin7.com
