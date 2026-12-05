# Source text of the current FORAY site

These files are the text of the current FORAY site at foray.dunin7.com, captured on 2026-12-05. They are the only source for the words on this website.

- **Owner:** the words belong to DUNIN7. The FORAY rules (specification, wire 4.3 schema, generator skill) are published under CC BY 4.0, with credit to DUNIN7. The code of DUNIN7's validator and anchoring service is DUNIN7's, all rights reserved. The owner of this repo approved keeping the text here on 2026-12-05.
- **Do not edit these files.** `MANIFEST.json` records a SHA-256 for each one. `npm run check:source` fails if a file changes. To refresh a page, capture it again, replace the file, and update the manifest in the same pull request, with a reason.
- **Use:** a content item whose `status` is `"approved"` must quote its text word for word from the file for its source page. The check compares them with whitespace collapsed. Punctuation and wording must match.
- **Not copied:** older versions of the docs and specs, the old 4.1 pages, and the screenshots. Only the current version of each of the 35 pages that has one is here. `/licence` has no page of its own on the current site. Its words are the footer statement on the home page.
- **Example values in the docs** such as the `Bearer frk_...` string are published examples. The string decodes to "this-is-not-a-real-secret-okay". They are not credentials.
- **Marvin's approval still applies.** Having the text here does not approve a claim. Marvin approves each claim before the public launch, and decides which wording wins where the old pages disagree with each other (for example wire 4.2 against 4.3, and `foray_currency` against `foray_asset`).

Files are named after their route: `/docs/onboarding` is `docs__onboarding.txt`. The route table is in `MANIFEST.json`.
