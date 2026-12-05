# FORAY website: design spec (v0.1, working draft)

**Date:** 5 December 2026 · **Task:** T-02 in `docs/BUILD-PLAN.md` · **Owner:** lead agent · **Status:** for review by the human owner. Colours and fonts are proposals until approved.

This is the only visual target for the build. Pages are checked against this document and against screenshot baselines made from it. Nothing outside this repo is a reference.

## 1. Design intent

FORAY is evidence. The site should feel like a well-kept standards body or an engineering reference: calm, exact and trustworthy, with the proof material close at hand. It should be quick to read for a developer and clear for an auditor.

Three words it should feel like: **exact, calm, open.**
Three words it should never feel like: **hyped, glossy, generic.**

## 2. Never rules

These keep the site from looking like a generic AI product page.

1. No gradients on text, buttons or backgrounds. No glow, blur blobs or glass effects.
2. No sparkle or star icons, no emoji, no "AI-powered" labels.
3. No stock photos, no invented people, no fake testimonials, no customer logos we do not have.
4. No made-up numbers, statistics or prices.
5. No decorative animation. Motion only explains a change of state.
6. No pill labels above headlines. Use a plain small-caps section label instead.

## 3. Themes

Dark and light are both first class. Both are built from the same named tokens, so a component never knows which theme it is in.

- The first visit follows the visitor's system setting.
- A switch in the header sets "system", "light" or "dark". The choice is saved in the browser.
- The theme is applied before the first paint, so there is no flash.
- Every baseline screenshot is taken in both themes.

### 3.1 Colour tokens

| Token | Dark | Light | Use |
|---|---|---|---|
| `--bg` | `#0B0C0E` | `#FAFAF8` | Page background |
| `--surface` | `#121418` | `#FFFFFF` | Cards, code blocks, header |
| `--surface-2` | `#181B20` | `#F2F2EE` | Hover, table stripes, inline code |
| `--line` | `#2A2F37` | `#D9D9D2` | Decorative hairlines and dividers |
| `--line-strong` | `#6B7280` | `#7C828C` | Borders of fields and controls (3:1 or better) |
| `--text` | `#ECEEF1` | `#14161A` | Body and headings |
| `--text-muted` | `#A3A9B3` | `#4B515C` | Secondary text |
| `--text-faint` | `#8A909B` | `#656B76` | Captions, labels |
| `--accent` | `#5EEAD4` | `#0F766E` | Links, primary button, focus |
| `--on-accent` | `#0B0C0E` | `#FFFFFF` | Text on the accent colour |
| `--ok` | `#4ADE80` | `#15803D` | "Match", verified |
| `--bad` | `#F87171` | `#B91C1C` | "No match", failed |

One accent only. Green and red appear only where the meaning is match and no match, as in the fingerprint diagram.

### 3.2 Contrast, measured

All text pairs meet WCAG AA (4.5:1) on both `--bg` and `--surface`.

| Pair | Dark on bg | Light on bg |
|---|---|---|
| `--text` | 16.83 | 17.33 |
| `--text-muted` | 8.28 | 7.64 |
| `--text-faint` | 6.10 | 5.13 |
| `--accent` | 13.23 | 5.24 |
| `--ok` | 11.23 | 4.80 |
| `--bad` | 7.07 | 6.19 |
| `--on-accent` on `--accent` | 13.23 | 5.47 |

`--line` is decorative (1.45 dark, 1.36 light), so it never carries meaning alone. `--line-strong` is 4.05 on dark and 3.70 on light against `--bg`.

### 3.3 Token file

The builder implements this in `app/tokens.css`. Components use only these names.

```css
:root,
:root[data-theme="light"] {
  --bg: #FAFAF8; --surface: #FFFFFF; --surface-2: #F2F2EE;
  --line: #D9D9D2; --line-strong: #7C828C;
  --text: #14161A; --text-muted: #4B515C; --text-faint: #656B76;
  --accent: #0F766E; --on-accent: #FFFFFF;
  --ok: #15803D; --bad: #B91C1C;
  color-scheme: light;
}
:root[data-theme="dark"] {
  --bg: #0B0C0E; --surface: #121418; --surface-2: #181B20;
  --line: #2A2F37; --line-strong: #6B7280;
  --text: #ECEEF1; --text-muted: #A3A9B3; --text-faint: #8A909B;
  --accent: #5EEAD4; --on-accent: #0B0C0E;
  --ok: #4ADE80; --bad: #F87171;
  color-scheme: dark;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    --bg: #0B0C0E; --surface: #121418; --surface-2: #181B20;
    --line: #2A2F37; --line-strong: #6B7280;
    --text: #ECEEF1; --text-muted: #A3A9B3; --text-faint: #8A909B;
    --accent: #5EEAD4; --on-accent: #0B0C0E;
    --ok: #4ADE80; --bad: #F87171;
    color-scheme: dark;
  }
}
```

## 4. Type

Proposal (human decides): a serif for display headings, a plain sans for text, a mono for code. The serif gives the site the weight of a published standard. All three load through `next/font`, with no layout shift.

| Role | Font | Fallback |
|---|---|---|
| Display and headings | Newsreader | Georgia, serif |
| Body and interface | Inter | system-ui, sans-serif |
| Code, fingerprints, routes | JetBrains Mono | ui-monospace, monospace |

### 4.1 Scale (desktop 1440 px, tablet 768 px, phone 375 px)

| Token | Desktop | Tablet | Phone | Weight | Use |
|---|---|---|---|---|---|
| `display` | 64 / 68 | 52 / 56 | 40 / 44 | 500 | Home headline |
| `h1` | 48 / 54 | 40 / 46 | 34 / 40 | 500 | Page titles |
| `h2` | 36 / 44 | 32 / 40 | 28 / 36 | 500 | Section titles |
| `h3` | 24 / 32 | 22 / 30 | 20 / 28 | 500 | Card and sub-section titles |
| `h4` | 18 / 28 | 18 / 28 | 17 / 26 | 600 | Small headings (Inter) |
| `body` | 17 / 28 | 17 / 28 | 16 / 26 | 400 | Text |
| `small` | 14 / 22 | 14 / 22 | 14 / 22 | 400 | Captions, table text |
| `label` | 12 / 16 | 12 / 16 | 12 / 16 | 600, +0.08em, uppercase | Section labels |
| `code` | 14 / 22 | 14 / 22 | 13 / 20 | 400 | Mono |

Sizes are in px for the spec and in `rem` in code. Line length for reading text is 65 to 75 characters.

## 5. Layout

### 5.1 Grid and spacing

- Page container: 1200 px maximum, centred. Side gutters: 24 px at 1440, 24 px at 768, 16 px at 375.
- 12-column grid at 1200, gap 24 px. 8 columns at 768. 4 columns at 375.
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Section vertical padding: 128 desktop, 96 tablet, 64 phone.
- Breakpoints: 640, 768, 1024, 1280.
- Radius: 6 px for controls, 10 px for cards and code blocks. No pill shapes.
- Lines: 1 px solid `--line`. Sections are separated by a full-width hairline.

### 5.2 Header

- Height 72 px, `--bg` background, 1px `--line` underline, sticky.
- Left: wordmark. Centre: Understand, Standard, Docs, Examples, Guides. Right: theme switch and one primary button, "Try it".
- Below 1024 px the menu collapses to a full-screen sheet with the same links. Focus is trapped while it is open.
- Menus that have sub-pages open on click, never on hover alone, and close with Escape.

### 5.3 Footer

- Four columns at desktop (Understand, Standard, Docs, Examples and guides), stacked at phone.
- The licence statement and the information address are copied verbatim from the current FORAY site.
- No oversized decorative wordmark.

### 5.4 Page templates

| Template | Used by | Layout |
|---|---|---|
| Home | `/` | Seven full-width sections, section 6 |
| Article | companion, trust model, proofs, about, implementers, guides | One column, 720 px reading width, optional table of contents on the right at 1024+ |
| Reference | specification, specs, API reference, glossary | Left navigation 260 px, content 720 px, table of contents 220 px. Code panels span the content column |
| Example | the 11 examples | Article layout with a record panel (JSON) beside or below the text |
| Index | `/docs`, `/examples`, `/guides` | Title, one-sentence intro, then a grid of cards, 3 columns at desktop, 2 at tablet, 1 at phone |
| Legal | `/licence` | Article layout |

## 6. Home page sections

Each section: 128 px vertical padding, a small-caps label, a title, then the body. All words come from the current site and carry a source tag (see `BUILD-PLAN.md`).

1. **Hero.** Centred. Label "FORAY", `display` headline, two sentences of text, two buttons (primary "Read the companion", secondary "Try it"). Below, a thin facts line.
2. **The problem.** Title, then a 2 by 2 grid. Each cell has a `h3` and a short paragraph, with hairlines between cells.
3. **What FORAY does.** Title and paragraph on the left. On the right, the five-step diagram (event, record, fingerprint, public entry, changed copy) drawn as SVG from tokens. The changed-copy branch uses `--bad`, the matching path uses `--ok`.
4. **Why a protocol, not a product.** Two text blocks side by side, with the line "You don't buy FORAY. You require it, or you implement it." set in `h3` between them.
5. **What an anchor proves.** Text on the left, a short "Why Kaspa first?" card on the right.
6. **Who relies on it.** Title "Enterprise audit today. AI-agent oversight next." and three short cards.
7. **Real today.** Two record cards, each showing a truncated fingerprint in mono and a link "See a record checked". A "Where to start" row with three links below.

## 7. Components

Every component has default, hover, focus, active, disabled and (where relevant) error states, in both themes. All are listed on `/design-system`.

| Component | Spec |
|---|---|
| Button | Primary: `--accent` fill, `--on-accent` text. Secondary: 1px `--line-strong` border, `--text`. Height 44, padding 0 20, radius 6, 15 px Inter 500. |
| Link | `--accent`, underline on hover and always underlined inside running text. |
| Card | `--surface`, 1px `--line`, radius 10, padding 24. |
| Code block | `--surface`, 1px `--line`, radius 10, mono 14. Copy button top right. Language tabs when more than one. |
| Inline code | `--surface-2`, radius 4, padding 2 6. |
| Callout | Left 3px bar in `--accent`, `--surface-2` fill. Variants: note, caution (uses `--bad`). |
| Table | Full width, 1px `--line` rows, header in `label` style, horizontal scroll on phone. |
| Fingerprint | Mono, breaks into groups of 8 with a thin space, wraps and never overflows at 375 px. Copy button. |
| Status badge | Text plus icon, never colour alone. Used for pending, committed, anchored, failed. |
| Tabs | Roving focus, arrow keys, visible indicator. |
| Table of contents | Sticky, highlights the current heading. |
| Theme switch | Three-way (system, light, dark), keyboard operable, labelled. |
| Breadcrumb | On every page below the top level. |

## 8. Motion and images

- Motion: 150 ms ease-out for hover and focus, 200 ms for menus and tabs. All of it stops under `prefers-reduced-motion`.
- Images: none are required. Diagrams are SVG built from tokens, so they follow the theme.
- Icons: one line-icon set, 1.5 px stroke, 20 px, from a single library chosen by the builder and recorded in `DECISIONS.md`.

## 9. Accessibility

- WCAG 2.2 AA. Skip link first on every page. One `h1` per page, headings in order.
- Visible focus ring: 2 px `--accent` outline with 2 px offset, on every interactive element.
- Touch targets 44 px or larger.
- Every diagram has a text version nearby.
- Page language set. No text is baked into images.

## 10. How the spec is checked

- **Tokens only.** A lint rule rejects hard-coded colours and font sizes in components.
- **Screenshot baselines.** Each page is captured at 375, 768 and 1440 px, in light and dark. A change to a baseline needs a stated reason in the pull request.
- **Contrast.** An automated check covers every text and token pair in both themes.
- **Phone check.** Pages are also looked at on a real phone before launch.

## 11. Decisions

Approved by the human owner on 5 December 2026. Changes can be made later through the lead agent.

1. Fonts (Newsreader, Inter, JetBrains Mono) and the teal accent: approved.
2. Header menu names (Understand, Standard, Docs, Examples, Guides): approved.
3. Primary header button is "Try it": approved.

Where things sit on each page is in `docs/LAYOUT-WIREFRAMES.md`.
