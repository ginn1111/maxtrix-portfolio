---
status: approved
scope: /workflow route, hero, and phase track tracer
owner: gin
---

# Spec — WF-1 /workflow route, hero, and phase track tracer

Source: GitHub issue #10. Parent behavior: GitHub issue #9 and `docs/plans/2026-10-29-workflow-page-design.md`.

## Problem

The portfolio has no page that shows how gin ships software with agents. Recruiters and clients cannot tell whether "AI-augmented" means rigorous engineering.

## Desired behavior

- **B1** The sidebar must show `WORKFLOW` directly after `PROJECTS`, linking to `/workflow`. It must be active on that route.
- **B2** `/workflow` must render exactly one `h1`. The hero headline is two-tone: "How I ship with agents." followed by the muted clause "I own intent and every gate; Hermes runs the rest."
- **B3** The hero must show a double-frame terminal containing real `hermes kanban list` lines from the matrix-port board, captured at implementation time with `HERMES_KANBAN_BOARD=matrix-port hermes kanban list`. It must carry a visible snapshot label.
- **B4** The phase track must expose Discovery, Shaping, Execution, and Decision as WAI-ARIA tabs (`tablist`/`tab`/`tabpanel`, `aria-selected`, arrow-key roving focus).
- **B5** Selecting a phase must update one detail panel showing summary, steps, skills, artifact paths, and an amber `GATE` line:
  - Discovery: gin approves Shaping handoff
  - Shaping: gin approves Execution Package; cards unblocked
  - Execution: `ginflow-gate` rejects missing evidence or drift
  - Decision: `approved_for_mr`; gin merges, agents never push
- **B6** All workflow content must come from one typed data module. One selected-phase state in the section component must be the only source of selection.
- **B7** Section headers must be asymmetric: headline left, description right, numbered index line.

## Inputs / outputs

- Input: typed phase data and the board snapshot.
- Output: a server-rendered `/workflow` page plus a client section with the selected-phase state.

## Constraints

- Use matrGINx tokens from `DESIGN.md` only (`--c-*` roles), with square corners, 1px hairlines, and no shadows or gradients. Terminal-dark supplies structure only, not its palette or sans headings.
- Use mono type only for code-adjacent text: paths, commands, skills, IDs.
- Name Hermes Agent as the sole worker. Do not list external agent CLIs.
- Every artifact path and card ID shown must exist in the repository or on the matrix-port board. Do not invent metrics.
- Add no new runtime dependency.
- Do not modify unrelated working-tree changes.

## Acceptance criteria

- **A1** Covers B1. The sidebar item is present and active on `/workflow`.
- **A2** Covers B2. The page has one `h1` with the two-tone headline.
- **A3** Covers B3. The snapshot lines match real matrix-port cards and carry a snapshot label.
- **A4** Covers B4 and B5. Selecting each phase by click and by arrow keys updates the detail panel.
- **A5** Covers B5. Every rendered artifact path exists in the repository.
- **A6** Covers B6 and B7. The data module is the single content source, and section headers are asymmetric.
- **A7** `pnpm run lint && pnpm run build` passes, and route checks run in headless Chromium against `pnpm run start`.
