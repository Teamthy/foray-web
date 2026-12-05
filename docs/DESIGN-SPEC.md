# FORAY website: design spec (v0.2, working draft)

**Date:** 5 December 2026 · **Task:** T-02 in `docs/BUILD-PLAN.md` · **Owner:** lead agent · **Status:** v0.2 reflects the owner's changes of 5 December: geometric sans headlines, a framed layout, ledger rules, a footer wordmark, an FAQ and a product panel. See section 11.

This is the only visual target for the build. Pages are checked against this document and against screenshot baselines made from it. Nothing outside this repo is a reference.

## 1. Design intent

FORAY is evidence. The site should feel like a well-kept standards body or an engineering reference: calm, exact and trustworthy, with the proof material close at hand. It should be quick to read for a developer and clear for an auditor.

Three words it should feel like: **exact, calm, open.**
Three words it should never feel like: **hyped, glossy, generic.**

## 2. Never rules

These keep the site from looking like a generic AI product page.

1. No soft effects: no glow, blur, glass, blobs, drop shadows for depth, or colour blends. Text and buttons are never gradient-filled. Hard-edged repeated patterns are allowed only where section 5.6 describes them.
2. No sparkle or star icons, no emoji, no "AI-powered" labels.
3. No stock photos, no invented people, no fake testimonials, no customer logos we do not have, no star ratings.
4. No made-up numbers, statistics, prices or dashboard metrics. Anything shown as an example is labelled "Sample".
5. No decorative animation. Motion only explains a change of state. The ledger rules and the wordmark do not move.
6. No pill labels above headlines. Use a plain small-caps section label instead.
7. Decoration is allowed only in three places: the frame (5.5), the ledger rules (5.6) and the footer wordmark (5.7). Nothing else is decorative.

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
  --rule-soft: color-mix(in srgb, var(--accent) 18%, transparent);
  --rule-strong: color-mix(in srgb, var(--accent) 40%, transparent);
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
/* --rule-soft and --rule-strong are defined once on :root and follow --accent in both themes. */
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

Fonts, changed by the owner on 5 December: a geometric sans for headings, a plain sans for text, a mono for code. Newsreader is dropped. All three are open fonts under the SIL Open Font License and load through `next/font`, with no layout shift. The licence file for each ships with the font.

| Role | Font | Fallback |
|---|---|---|
| Display and headings | Outfit | system-ui, sans-serif |
| Body and interface | Inter | system-ui, sans-serif |
| Code, fingerprints, routes | JetBrains Mono | ui-monospace, monospace |

Headings (`display`, `h1`, `h2`, `h3`) use letter-spacing -0.02em. Everything else uses 0. Outfit is a similar geometric style to the sample the owner liked, not a copy of any one typeface. The owner may swap it for another open geometric sans later, and only `--font-display` and the font file change.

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

#### Full-bleed sections

Every section on every page is edge to edge and fills the screen, on desktop and on phone. The owner decided this on 5 December.

- A section's background, its separator and any decoration run the full width of the screen, from the left edge to the right edge. They never stop at the 1200 px column.
- Only the content sits inside the 1200 px container and its gutters. Text keeps its reading width.
- A section is at least one screen tall: `min-height: 100svh`, with the content centred vertically. Use `svh`, not `vh`, so a phone's address bar does not hide the bottom. A section whose content is taller than the screen grows. Nothing is cut off or scrolled inside the section.
- Use `width: 100%` for the full width, never `100vw`, so a scrollbar cannot cause sideways scroll. No horizontal scroll at any width.
- On the home page every one of the ten sections follows this. On other pages it applies to the title band at the top. Long article and reference text is not forced to a screen height.
- The header and footer are full width too. The footer is not forced to a screen height.
- At 375 px the sections are still one column, 16 px gutters, and at least one screen tall. If that leaves empty space, the content is centred. Do not add filler.

### 5.2 Header

- Height 72 px, `--bg` background, 1px `--line` underline, sticky.
- Left: wordmark. Centre: Understand, Standard, Docs, Examples, Guides. Right: theme switch and one primary button, "Try it".
- Below 1024 px the menu collapses to a full-screen sheet with the same links. Focus is trapped while it is open.
- Menus that have sub-pages open on click, never on hover alone, and close with Escape.

### 5.3 Footer

- Four columns at desktop (Understand, Standard, Docs, Examples and guides), stacked at phone.
- The licence statement and the information address are copied verbatim from the current FORAY site.
- The large outlined wordmark sits behind the link columns, see 5.7.

### 5.4 Page templates

| Template | Used by | Layout |
|---|---|---|
| Home | `/` | Ten full-width sections inside the frame, section 6 |
| Article | companion, trust model, proofs, about, implementers, guides | One column, 720 px reading width, optional table of contents on the right at 1024+ |
| Reference | specification, specs, API reference, glossary | Left navigation 260 px, content 720 px, table of contents 220 px. Code panels span the content column |
| Example | the 11 examples | Article layout with a record panel (JSON) beside or below the text |
| Index | `/docs`, `/examples`, `/guides` | Title, one-sentence intro, then a grid of cards, 3 columns at desktop, 2 at tablet, 1 at phone |
| Legal | `/licence` | Article layout |

### 5.5 Frame

Every page's content sits inside one centred column with hairline edges.

- The column is the 1200 px container. Its left and right edges are 1px dashed lines in `--line`, full page height, behind the header and footer too.
- Each section is separated by a 1px dashed line in `--line` that runs edge to edge across the full screen width. Where a separator meets a column edge, a small solid triangle marker (8 px wide, pointing down) in `--line-strong` sits on the edge.
- Content inside a section keeps 48 px padding from the edge lines at desktop and 16 px at phone.
- Below 768 px the edge lines and markers are removed. Section separators stay.
- Grids inside sections (the two-column "problem" grid, the audience tabs) use 1px dashed `--line` between cells and no outer box.
- The frame is decoration: it is `aria-hidden`, has no focus and carries no information.

### 5.6 Ledger rules

A pattern of thin vertical lines fills two bands: the hero and the closing call-to-action band (sections 1 and 10). It stands for the columns of a ledger.

- Lines are 1 px wide, spaced 32 px apart, across the full screen width of the band (edge to edge) and the full height of the band. No glow, no blur, no fade, no animation.
- Every line is `--rule-soft`. Every fourth line is `--rule-strong`. Nothing else is drawn.
- Drawn as a hard-stop CSS background or SVG, behind the content, `aria-hidden`.
- Under the headline and body text the lines stay. The worst case is text on a `--rule-strong` line. Measured: 5.78 in dark and 9.63 in light, above the 4.5 minimum. The contrast check must keep this pair (see section 10).
- At phone width the spacing is 24 px and lines stay inside the 16 px gutters.
- This is our own pattern. It is not a copy of any other site's artwork.

### 5.7 Footer wordmark

- The word FORAY, set in `--font-display` at weight 600, 22vw at desktop (never over 320 px), 30vw at phone, outlined with a 1px stroke in `--line` and no fill.
- It sits at the bottom right of the footer, behind the link columns, cropped by the footer's bottom edge so about 60 percent of the letters show.
- It is `aria-hidden`, not selectable, not focusable, and not part of the page's reading order. Links above it stay fully readable: the stroke is `--line`, never stronger.
- No animation, no hover effect.

## 6. Home page sections

Ten sections. Each: 128 px vertical padding, a small-caps label, a title, then the body. All words come from the current site and carry a source tag (see `BUILD-PLAN.md`). The page sits inside the frame (5.5). Every section is full-bleed and at least one screen tall (5.1). Sections 1 and 10 carry ledger rules (5.6).

1. **Hero.** Centred, over ledger rules. Label "FORAY", `display` headline, two sentences of text, two buttons (primary "Read the companion", secondary "Try it"). Below, a thin facts line.
2. **The problem.** Title "Transaction evidence you can't take outside the building", then a 2 by 2 grid with dashed hairlines between cells: fragmented records, records that can be revised, late detection, privacy against transparency.
3. **The solution.** "Records that prove themselves". Title and paragraph on the left. On the right, the five-step diagram (event, record, fingerprint, public entry, changed copy) drawn as SVG from tokens. The changed-copy branch uses `--bad`, the matching path uses `--ok`.
4. **Why a protocol, not a product.** Two text blocks side by side ("Why a protocol, not a product" and "Adopted by demand, not sold by integration"), with the line "You don't buy FORAY. You require it, or you implement it." set in `h3` between them.
5. **What an anchor proves.** Text on the left, a short statement of what an anchor does and does not prove on the right, linking to the trust model.
6. **Why Kaspa first.** Its own section. Text on the left. On the right, a short entry card: fingerprint in, public entry out, "reveals nothing about the record". Closes with the line "The evidence layer has to outlive the systems it evidences".
7. **Who relies on it.** Title "Enterprise audit today. AI-agent oversight next." Below it, tabs on the left and a product panel on the right (see 6.1). Three tabs: "Auditors and regulators", "Companies whose systems differ", "Software agents". Each tab has one short sentence taken from the current site.
8. **Real today.** "Two records you can check right now". Two record cards, each showing a truncated fingerprint in mono and a link "See a record checked".
9. **FAQ.** Two columns. Left: label "FAQ" and title. Right: an accordion of questions and answers, separated by hairlines. Built with native `<details>` and `<summary>`, no script. None open by default. The questions and answers are in `docs/FAQ-DRAFT.md`: each answer is the current site's own wording, with its source page. The owner agreed on 5 December to build it in now. It is hidden from the public launch until Marvin approves each answer (a single flag in `content/`).
10. **Where to start.** "Three pages tell the story": companion, trust model, proofs, plus the industry guides. Ends in a call-to-action band over ledger rules, with the primary button.

### 6.1 Product panel

A panel on the right of section 6. It is built from our own components, not an image, so it follows both themes and stays sharp. It shows how FORAY works, with no invented metrics. Every example value is labelled "Sample".

Frame: a card (`--surface`, 1px `--line`, radius 10) with a header row. The header row holds the panel name on the left and the word "Sample" in a small outlined tag on the right. No traffic-light dots, no window chrome.

**Panel A, Auditors and regulators: "Record check".**
- Left, an editable text area holding a short sample record, mono 14. Below, the label "Stored fingerprint" and a Fingerprint showing the SHA-256 of the original sample text.
- Right of it, "Recomputed fingerprint" which updates as the text is edited.
- Under both, a status badge: "Match" (`--ok`, check icon) when they are equal, "No match" (`--bad`, cross icon) when they differ. Never colour alone.
- A caption: "Change one character and the fingerprint no longer matches." from the current site's idea of a changed copy.
- The hashing uses the browser's Web Crypto SHA-256 on the sample text. It is a real hash of the sample, not an invented one. It is a demonstration only: a real FORAY fingerprint covers the record in the form the specification defines. The panel says so in one line under the caption. Wording needs Marvin's approval.
- Nothing here calls FORAY or any server. No anchor call is made.

**Panel B, Companies whose systems differ: "One common form".**
- Two small code blocks side by side, each labelled "System A, sample" and "System B, sample". They describe the same sample deal in different shapes.
- A row of arrows (inline SVG) leading to one third block, "Common form, sample", in FORAY's shape. Words and fields come from an example page on the site, tagged with their source.

**Panel C, Software agents: "Who committed to what, and when".**
- A short table of three sample entries: time, actor, commitment, and a truncated fingerprint. Time and actor values are plain sample labels, for example "Agent A, sample".
- A Status badge column is not used here, since nothing is anchored in the demo.

Rules for all three: no numbers presented as results, no percentages, no growth arrows, no avatars, no charts. Restraint is the point: mono data, hairlines, one accent. Panel switching uses the Tabs component, keyboard operable, with the panel as `role="tabpanel"`.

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
| Frame | Section 5.5. Decorative, `aria-hidden`. |
| LedgerRules | Section 5.6. Decorative, `aria-hidden`. Used twice on the home page (hero and closing band). |
| FooterWordmark | Section 5.7. Decorative, `aria-hidden`. |
| Accordion | Native `<details>` and `<summary>`. Chevron icon rotates 180 degrees open, 150 ms. 44 px minimum row height. Hairline between rows. No script. |
| ProductPanel | Section 6.1. Panels A, B and C. Always carries the "Sample" tag. |
| RecordCheck | The interactive part of panel A. Client component. The only client code besides the allowed list in the master brief. |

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
- **Contrast.** An automated check covers every text and token pair in both themes. It also covers text on the strong ledger rule colour, which is the colour of `--bg` mixed with 40 percent `--accent`.
- **Phone check.** Pages are also looked at on a real phone before launch.

## 11. Decisions

Approved by the human owner on 5 December 2026. Changes can be made later through the lead agent.

1. Fonts: changed on 5 December to Outfit (headings), Inter and JetBrains Mono. The teal accent stands.
2. Header menu names (Understand, Standard, Docs, Examples, Guides): approved.
3. Primary header button is "Try it": approved.
4. 5 December: the owner asked for a framed layout, ledger rules, an outlined footer wordmark, a geometric sans, an FAQ and a product panel. The never rules in section 2 were relaxed to allow them in three named places only.
5. The FAQ is drafted from the current site's own words in `docs/FAQ-DRAFT.md`. The owner approved building it in on 5 December. Marvin approves each answer before the public launch.
6. Home has ten sections: hero, problem, solution, protocol, anchor, Kaspa, who relies, real today, FAQ, where to start.

Where things sit on each page is in `docs/LAYOUT-WIREFRAMES.md`.
