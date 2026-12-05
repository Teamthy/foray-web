# Design system

Move 03: create your design system (the rules before the pages). Fill this in, then make
`app/tokens.css` match it. Claude can draft it from `BRAND.md` and your
references. See `prompts/03-design-system.md`.

## Palette

| Name | Hex | Use |
| --- | --- | --- |
| [NAME] | [#HEX] | Page background (`--color-bg`) |
| [NAME] | [#HEX] | Cards and bands (`--color-surface`) |
| [NAME] | [#HEX] | Text (`--color-text`) |
| [NAME] | [#HEX] | Secondary text (`--color-muted`) |
| [NAME] | [#HEX] | The one action colour (`--color-accent`) |
| [NAME] | [#HEX] | Lines and borders (`--color-border`) |

## Type pairing

- Display font: [FONT NAME]
- Body font: [FONT NAME]
- Why this pairing: [ONE SENTENCE. What idea does the type carry?]

## Voice (short version, full version in BRAND.md)

- Sounds like: [3 WORDS]
- Never sounds like: [3 WORDS]
- Words we never use: [LIST]

## Type scale

| Step | Size | Use |
| --- | --- | --- |
| xs | [SIZE] | [USE] |
| sm | [SIZE] | [USE] |
| base | [SIZE] | Body text |
| lg | [SIZE] | Lead paragraphs |
| xl | [SIZE] | Small headings |
| 2xl | [SIZE] | Section headings |
| 3xl | [SIZE] | Page headings |

## Spacing

[SPACING RULE: the base unit, and how sections breathe. For example: 8px base, sections 72px apart.]

## Five "never" rules

1. Never [RULE].
2. Never [RULE].
3. Never [RULE].
4. Never [RULE].
5. Never [RULE].

## Imagery rules

- [WHAT KIND OF PHOTOS? What is in them, how are they lit, what is never in them?]
- [CROP AND RATIO RULES]
- [ILLUSTRATION OR ICON RULES, if any]

## Motion rules

- [WHAT MOVES, AND HOW MUCH? For example: links fade in 150ms. Nothing else.]
- Respect `prefers-reduced-motion`. Nothing loops. Nothing bounces.
