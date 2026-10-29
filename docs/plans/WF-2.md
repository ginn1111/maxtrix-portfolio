---
status: completed
scope: ownership figure and system boundary execution
owner: ginb
---

# Plan — WF-2 Ownership figure and system boundary

1. Read the WF-1 section component and data module. Confirm the selected-phase state is reused. Covers A3.
2. Add ownership and layer data (with parent nesting) to the data module. Covers A1, A2.
3. Render the character-cell ownership figure with a selected-column marker and text alternative. Render the nested boundary list with `aria-current` lighting. Covers A1–A4.
4. Run `pnpm run lint`. Run `pnpm run build && pnpm run start`, then check in headless Chromium that each phase moves the marker and sets the expected `aria-current` layers. Covers A1–A5.
5. Mark spec and plan completed, commit scoped work, run the harness, and request review with evidence.
