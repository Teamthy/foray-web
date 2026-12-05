# FORAY website: build plan (v0.1, working draft)

**Date:** 5 December 2026 · **Status:** for review by the human owner and the second agent. No page content is final until Marvin approves it.

## 1. Goal and ground rules

A new FORAY website, built from scratch with Next.js and TypeScript. It should look mature and developer friendly, with 36 routed pages, designed as one system and then built.

- **Nothing references any outside site or template.** No names, links, comments, filenames or copied code or images. The design is our own, written down in `docs/DESIGN-SPEC.md` (task T-02) and checked against that document only.
- **No invented content.** No testimonials, customer logos, prices, numbers or API behaviour that we cannot source. Gaps stay as `[BRACKETS]` and are tracked in `content/GAPS.md`.
- **No FORAY anchor call from development, tests or CI.** Reads and the free validator may be used. Anything that anchors needs Marvin's approval.
- **Secrets never enter the repo, logs or chat.**
- **Reviews:** every change is a branch and a pull request. Nobody merges their own pull request. The lead agent reviews every pull request of the builder agent. The builder reviews the lead's. The human owner merges.

## 2. Roles

| Who | Does |
|---|---|
| **Lead agent (Claude, this session)** | Architecture, design spec, content model, task cards, reviews every pull request, final checks. Writes only the pieces that set the pattern for others (the layout shell, the content schema, CI). |
| **Builder agent** | Writes most of the code: components, pages, tests, from task cards. |
| **Human owner (Olusanya)** | Sets priorities, merges, carries questions to Marvin. |
| **Marvin Percival** | Approves facts and claims, hosting, domain, version choices. |

## 3. Decisions

**Made (5 December 2026, by the human owner):**
1. **Next.js 16.** The imported starter's version is kept.
2. **Hosting: Vercel, for now.** Domain and redirects are still to be decided.
3. **Words come from the existing FORAY website, without drift.** Each piece of text is copied verbatim with its source page and capture date. Any change of wording needs Marvin's approval. Where the existing pages contradict each other (for example wire version or field names), the contradiction goes to `content/GAPS.md` and Marvin settles it before we publish either wording. The lead agent acts as product manager, product designer and marketer: it decides the order, the structure and which existing words lead, and never invents new claims.
4. **Dark theme and light theme,** both built from the same tokens, with a switch and respect for the visitor's system setting.

**Still open:**
5. Domain, and whether old URLs need redirects.
6. Who approves each claim (Marvin, through the human owner).
7. Whether a "try it" validator is wanted on the site, and how the rate limit (10 per 60 s per IP) is handled.
8. Which pages are in the first launch and which wait.

## 4. Sitemap (36 pages plus system routes)

Built from the pages that exist on the current FORAY website (captured 5 December 2026), so every page has real words to carry. Only current versions are in the first launch. Older versions are listed under "Archive" and wait for decision 8.

**Home (1):** `/`

**Understand (5):** `/companion` (the plain-English companion), `/trust-model`, `/proofs`, `/about`, `/glossary`

**Standard (3):** `/specification` (wire 4.3), `/specs/custody-model` (v0.10), `/specs/verifier` (v0.14)

**Docs (8):** `/docs`, `/docs/api-reference` (v1.4), `/docs/client-credentials`, `/docs/custody-receiver`, `/docs/onboarding`, `/docs/auditor-verification-walk`, `/docs/custody-payload-example`, `/docs/custody-receiver-example`

**Implementers (1):** `/implementers`

**Examples (12):** `/examples`, then `/examples/cash-sale`, `/examples/depreciation`, `/examples/batch-payment`, `/examples/auto-loan`, `/examples/energy-p-p-a`, `/examples/fx-spot`, `/examples/manufacturing`, `/examples/overnight-repo`, `/examples/salesforce-opportunity`, `/examples/payroll`, `/examples/governance-agent-activity`

**Guides (5):** `/guides`, `/guides/defense-contractors`, `/guides/financial-services`, `/guides/manufacturing-supply-chain`, `/guides/energy`

**Legal (1):** `/licence` (the licence statement from the current footer, verbatim)

**System:** `not-found` (404), `/sitemap.xml`, `/robots.txt`, `/design-system` (internal, noindex).

**Archive (not in the first launch):** older API reference, onboarding, verification walk, custody model and verifier versions; the wire 4.1 specification and trust model.

**External:** the live demo stays on its own address and is linked, not rebuilt. There is no pricing page: none is published.

## 5. Home page: ten sections

Each section uses the words of the matching part of the current home page, in this order. The layout is in `docs/DESIGN-SPEC.md` section 6.

1. **Hero:** "An open protocol for the form of the record, not the system that produces it", with the two lines under it, and links to the companion and the demo.
2. **The problem:** "Transaction evidence you can't take outside the building" and its four points.
3. **The solution:** "Records that prove themselves", with the event, record, fingerprint, public entry and changed-copy diagram.
4. **Why a protocol, not a product,** with "Adopted by demand, not sold by integration".
5. **What an anchor proves.**
6. **Why Kaspa first.**
7. **Who relies on it:** "Enterprise audit today. AI-agent oversight next.", with the product panel.
8. **Real today:** "Two records you can check right now".
9. **FAQ:** drafted from the site's own words in `docs/FAQ-DRAFT.md`. Built in now by the owner's decision of 5 December. Public only when Marvin approves each answer.
10. **Where to start:** "Three pages tell the story", then the closing call to action.

## 6. Waves

| Wave | What | Done when |
|---|---|---|
| 0 | Open decisions in section 3 (items 5 to 8) | Written in `DECISIONS.md`, approved |
| 1 | Foundation: merge the starter import, replace `CLAUDE.md` with our rules, remove the starter author's details, CI (lint, typecheck, build, link check) | CI green on main |
| 2 | Design spec and tokens (colour, type, spacing, grid, borders), then the component library | `/design-system` shows every component; no hard-coded colours anywhere |
| 3 | Layout shell: header with menus, footer, doc layout with sidebar and table of contents, API layout with code panels, page templates (doc, API, use case, legal) | Every template renders with sample content at 375, 768 and 1440 px |
| 4 | Home page, built to the design spec | Matches the spec at three widths |
| 5 | Content in batches: protocol, docs, API, verify, use cases, company and legal | Every claim sourced and approved; gaps tracked |
| 6 | Interactive parts: code tabs, copy buttons, search, optional validator | Works with keyboard; no anchor calls |
| 7 | Hardening: accessibility, performance, SEO (sitemap, metadata, social cards), e2e tests, visual baselines | Gates in section 8 pass |
| 8 | Launch: deploy, domain, redirects, monitoring | Marvin's go |

## 7. Task cards (first ten)

| ID | Task | Owner | Reviewer |
|---|---|---|---|
| T-01 | Decisions record | Lead | Human |
| T-02 | Design spec and tokens | Lead | Human |
| T-03 | Replace `CLAUDE.md`, clean starter files | Builder | Lead |
| T-04 | CI: lint, typecheck, build, link check | Builder | Lead |
| T-05 | Content model: typed files, source tag on every claim, `GAPS.md`. The site text is in `content/source/` (committed 5 December by the owner's decision). Fill items from it word for word; `[BRACKET]` stays only where no source exists | Builder | Lead |
| T-06 | Layout shell: header, footer, menus | Builder | Lead |
| T-07 | Component library (buttons, cards, code block, tabs, callouts, tables) | Builder | Lead |
| T-08 | The six page templates in the design spec (home, article, reference, example, index, legal). Done only when `components/StubPage.tsx` is deleted, no file imports it, and a test fails if it comes back | Builder | Lead |
| T-09 | Home page, ten sections | Builder | Lead |
| T-10 | Route test: every sitemap entry exists, no orphan or broken links | Builder | Lead |

Each later page batch gets its own cards from the lead.

## 8. Quality gates (every pull request)

- Lint, typecheck and build pass. Tests are written first and pass.
- Colours, spacing and type come from tokens only.
- No outside names, links or copied material. No placeholder text visible on a live page.
- Every factual claim has a source tag and has been approved. A check compares each quoted string with the stored source text, so wording cannot drift.
- Keyboard use and contrast meet WCAG AA. Checked at 375 px and 1440 px.
- Visual baselines for each page at 375, 768 and 1440 px, in both themes; a change needs a stated reason.
- Performance budget set in T-04 and tracked.
- The description says what changed, why, and how it was checked.

## 9. Risks

- Content depends on Marvin's approval and on the existing site's wording being consistent and could stall pages. Mitigation: build templates and the home page first.
- The 10 per 60 s rate limit makes a live validator on the site fragile. Mitigation: optional, behind a decision.
- Two agents editing the same files. Mitigation: task cards own files; one branch per task; the lead sequences merges.
- "Pixel perfect" needs a fixed target. Mitigation: the design spec and visual baselines are the target.
