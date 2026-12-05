# Layout wireframes (v0.1)

Companion to `docs/DESIGN-SPEC.md`. These show where things sit. Sizes and colours come from the spec. Widths are at 1440 px unless stated. `[ ]` is a box, `---` is a hairline.

## Header (all pages, 72 px, sticky)

```
| FORAY        Understand  Standard  Docs  Examples  Guides        [theme] [Try it] |
---------------------------------------------------------------------------------
```
Below 1024 px: wordmark left, `[theme] [menu]` right. Menu opens a full-screen sheet.

## Frame (all pages, desktop)

```
          :  content column, 1200 px, dashed hairline edges  :
          :                                                  :
 header --:--------------------------------------------------:-- 72 px
          :                                                  :
 section  :  48 px padding                                    :
          :                                                  :
 ---------v--------------------------------------------------v---------
   dashed separator, small down-pointing marker where it meets each edge
```
Edges and markers are decoration only and disappear below 768 px.

## Home

```
1 HERO (ledger rules behind: | | | |# | | | |# every 32 px, every 4th stronger)
                       FORAY (label)
              Headline (display, max 2 lines)
         Two sentences of text (max 640 px wide)
              [Read the companion]  [Try it]
              facts line (small, faint)
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
2 THE PROBLEM
 label / h2
 | h3 + text          : h3 + text          |
 - - - - - - - - - - - - - - - - - - - - - -
 | h3 + text          : h3 + text          |
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
3 THE SOLUTION
 | label / h2 / text  |  [ diagram: event > record > fingerprint > public entry ] |
 |                    |  [ changed copy: no match (bad)  /  match (ok) ]          |
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
4 WHY A PROTOCOL
 | text block A       | text block B       |
         "You don't buy FORAY. You require it, or you implement it." (h3, centred)
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
5 WHAT AN ANCHOR PROVES
 | label / h2 / text  |  statement of what it proves and its limits, link to trust model |
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
6 WHY KASPA FIRST
 | label / h2 / text  |  [entry card: fingerprint in > public entry out] |
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
7 WHO RELIES ON IT
 label / h2
 | tabs 40%                              | product panel 60%                  |
 | > Auditors and regulators   (active)  | [Record check            Sample]   |
 |   one sentence                        | [ text area | recomputed fp ]      |
 | > Companies whose systems differ      | [ stored fp  | Match / No match ]  |
 | > Software agents                     | [ caption ]                        |
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
8 REAL TODAY
 | [record card + fingerprint] | [record card + fingerprint] |
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
9 FAQ
 | label / h2         | question 1                              v |
 |                    | ----------------------------------------- |
 |                    | question 2                              v |
 |                    | ----------------------------------------- |
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
10 WHERE TO START (ledger rules behind)
 Three pages tell the story:  companion   trust model   proofs   guides
              closing headline   [primary button]
- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
FOOTER: 4 columns of links, licence line, information address
        outlined FORAY wordmark behind the columns, bottom right, cropped by the edge
```
Every section is edge to edge and at least one screen tall (`min-height: 100svh`), content centred, on desktop and phone. Separators and ledger rules run the full screen width. Only the content sits in the 1200 px column.

At 768 px: two-column rows keep two columns until 768, then stack. In section 7 the tabs sit above the panel below 1024 px. At 375 px: everything stacks, one column, 16 px gutters, frame edges removed.

## Product panel (section 7)

```
 +------------------------------------------------------+
 | Record check                              [ Sample ] |
 |------------------------------------------------------|
 | Sample record (editable)        Recomputed fingerprint|
 | [ text area, mono 14      ]     3f9c a1b2 ...         |
 |                                                      |
 | Stored fingerprint                                   |
 | 3f9c a1b2 ...                                        |
 |------------------------------------------------------|
 | [check] Match      (or [cross] No match)             |
 | Change one character and the fingerprint no longer   |
 | matches.                                             |
 | Demonstration only. A real fingerprint is defined by |
 | the specification.                                   |
 +------------------------------------------------------+
```
Panel B shows two small code blocks (System A, System B) with arrows to one common-form block. Panel C shows a three-row table of sample entries. All values are labelled sample.

## Article (companion, trust model, proofs, about, implementers, guides, licence)

```
 breadcrumb
 h1
 intro paragraph
 |  text column 720 px                         | table of contents 220 px (1024 px and up, sticky) |
 |  h2, paragraphs, callouts, tables, code      |
```
Centred. Below 1024 px the table of contents moves to a collapsed list above the text.

## Reference (specification, specs, API reference, glossary)

```
 breadcrumb
 | left nav 260 px | content 720 px                      | on this page 220 px |
 | sticky          | h1, h2, code panels, tables         | sticky              |
```
Below 1024 px: left nav becomes a "Contents" disclosure above the text. Code panels scroll sideways inside the panel, not the page.

## Example (the 11 examples)

```
 breadcrumb
 h1 + one-line summary
 | text column 720 px            | record panel 420 px (JSON, copy button, sticky) |
 | steps: event, record, checks  |                                                 |
```
Below 1024 px: the record panel sits under the summary, before the steps.

## Index (docs, examples, guides)

```
 h1 + one-sentence intro
 | card | card | card |
 | card | card | card |
```
3 columns at 1024 px and up, 2 at 640 px, 1 below. Cards are equal height. Each card: h3, two lines of text, link.

## Status states shown on records

```
 [pending] [committed] [anchored] [failed]   each = icon + word, never colour alone
```

## 404

```
 h1 "Page not found" (words to be confirmed), one paragraph, link to home and to docs
```
