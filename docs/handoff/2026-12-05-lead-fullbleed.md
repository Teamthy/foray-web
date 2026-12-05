# Handoff: 2026-12-05, lead (full-bleed sections)

**Branch:** `docs/spec-fullbleed`

## Done
- The owner asked for every section to be edge to edge and full screen, on desktop and mobile.
- Design spec 5.1 now has a "Full-bleed sections" rule. Section 5.5 (separators), 5.6 (ledger rules), section 6 and the home wireframe follow it.
- Documents only. Nothing was built or looked at in a browser.

## What it means for the builder
- The shared `Section` component gets a full-bleed wrapper: the section is `width: 100%` with the content inside the container. Background, separators and decoration run edge to edge.
- `min-height: 100svh` with the content centred vertically. Use `svh`, not `vh`.
- The LedgerRules component fills the full width of its band. The old limit of 52 lines (about 1664 px) is too few on wide screens. Draw enough lines to cover the width, or use a repeating pattern, so wide monitors are covered.
- The dashed column edges stay inside the full-bleed sections. Only separators and backgrounds go edge to edge.
- Applies to T-08 (title band on every template) and T-09 (all ten home sections).
- Watch for sideways scroll at 375, 768 and 1440 px.

## Not decided
- I read "full screen" as full width and at least one screen tall. If the owner meant only full width, remove the min-height rule.
