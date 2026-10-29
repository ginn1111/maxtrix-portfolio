---
status: approved
scope: /workflow route, hero, and phase track tracer execution
owner: ginb
---

# Plan — WF-1 /workflow route, hero, and phase track tracer

1. Read the Next.js 16 App Router page/metadata guidance in `node_modules/next/dist/docs/`, `DESIGN.md`, `app/shared/sidebar.tsx`, and the `app/specs/page.tsx` pattern. Confirm the route seam. Covers A7.
2. Capture real matrix-port board lines with `HERMES_KANBAN_BOARD=matrix-port hermes kanban list`. Add the typed workflow data module (phases, board snapshot). Covers A3, A5, A6.
3. Add the `/workflow` server page with metadata, and a client section holding selected-phase state. Render the hero and the phase-track tabs with the detail panel. Covers A2–A4, A6.
4. Add the `WORKFLOW` sidebar item after `PROJECTS`. Covers A1.
5. Run `pnpm run lint`. Run `pnpm run build && pnpm run start`, then check in headless Chromium: one `h1`, active nav, tab clicks and arrow keys, and that every rendered artifact path exists. Covers A1–A7.
6. Mark spec and plan completed, commit scoped work, run the Ginflow candidate-baseline harness, and request review with verification and artifact-baseline evidence.
