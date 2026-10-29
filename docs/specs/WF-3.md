---
status: completed
scope: hard limits, motion, and responsive finish
owner: gin
---

# Spec — WF-3 Hard limits, motion, and responsive finish

Source: GitHub issue #12. Parent behavior: GitHub issue #9 and `docs/plans/2026-10-29-workflow-page-design.md`.

## Problem

The page must prove that agent autonomy is bounded, and must stay usable under reduced motion and on narrow screens.

## Desired behavior

- **B1** The hard-limits section must list four rules, each with its enforcing mechanism and a text label (not color alone):
  - no `git push` to remote
  - no secrets or `.env` access
  - completion blocked without fresh verification evidence (`ginflow-gate`)
  - one active card per workspace
- **B2** Sections 1–4 must reveal once on scroll through React Bits `AnimatedContent`. Install it via `pnpm dlx shadcn@latest add https://reactbits.dev/r/AnimatedContent-TS-TW.json`, which uses the already-installed gsap. Settings: ~12px rise, 0.4s. Nothing loops.
- **B3** Tab content must cross-fade in 150ms with a reserved minimum height.
- **B4** Under `prefers-reduced-motion`, all content must render static and complete.
- **B5** At a 375px viewport:
  - the layout is a single column
  - the snapshot and ownership figure scroll inside their frames with a `mask-image` fade
  - document scroll width does not exceed viewport width
- **B6** The throwaway `sketches/` prototypes must be removed.

## Constraints

- Use matrGINx tokens from `DESIGN.md` only (`--c-*` roles), with square corners, 1px hairlines, and no shadows or gradients. Terminal-dark supplies structure only, not its palette or sans headings.
- Use mono type only for code-adjacent text: paths, commands, skills, IDs.
- Name Hermes Agent as the sole worker. Do not list external agent CLIs.
- Every artifact path and card ID shown must exist in the repository or on the matrix-port board. Do not invent metrics.
- Add no new runtime dependency.
- Do not modify unrelated working-tree changes.

## Acceptance criteria

- **A1** Covers B1. All four limits render with mechanism and text label.
- **A2** Covers B2. `AnimatedContent` is present, and the manifest gains no new runtime dependency.
- **A3** Covers B3 and B4. With reduced motion emulated, all content is visible immediately.
- **A4** Covers B5. No page-level horizontal scroll at 375px.
- **A5** Covers B6. `sketches/` is absent.
- **A6** `pnpm run lint && pnpm run build` passes, and full route checks are recorded.
