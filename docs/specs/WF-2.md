---
status: completed
scope: ownership figure and system boundary
owner: gin
---

# Spec — WF-2 Ownership figure and system boundary

Source: GitHub issue #11. Parent behavior: GitHub issue #9 and `docs/plans/2026-10-29-workflow-page-design.md`.

## Problem

The phase track shows what happens, but not who owns each phase or which systems the agents can touch.

## Desired behavior

- **B1** A character-cell (`<pre>`) ownership figure must show human and agent rows across the four phases:
  - human: frame / approve / — / merge
  - agent: research / draft / build / —
- **B2** The selected phase's column must carry the single cyan marker. The figure must expose an equivalent text alternative.
- **B3** The system boundary must be a semantic nested list matching real containment:
  - HUMAN (gin)
  - WORKSPACE herdr, containing ORCHESTRATION Hermes Agent (profiles gintary, ginb; Kanban; cron; memory)
    - HARNESS gin-harness (ginflow skill, ginflow-gate, routing core, skills)
    - WORKERS (Hermes Kanban workers, one per card, isolated worktree)
  - CONTEXT (CodeGraph, drawio MCP, Open Design, Notion, NotebookLM, 9router)
  - TARGET (repo + GitHub)
- **B4** Layers active in the selected phase must be lit and carry `aria-current`. The rest must dim to no less than 0.6 opacity.
- **B5** The phase track, ownership figure, and boundary must derive from the same selected-phase state from WF-1.
- **B6** Adjacent sections must not share a shape: tabbed frame, then character-cell figure, then nested boxes.

## Constraints

- Use matrGINx tokens from `DESIGN.md` only (`--c-*` roles), with square corners, 1px hairlines, and no shadows or gradients. Terminal-dark supplies structure only, not its palette or sans headings.
- Use mono type only for code-adjacent text: paths, commands, skills, IDs.
- Name Hermes Agent as the sole worker. Do not list external agent CLIs.
- Every artifact path and card ID shown must exist in the repository or on the matrix-port board. Do not invent metrics.
- Add no new runtime dependency.
- Do not modify unrelated working-tree changes.

## Acceptance criteria

- **A1** Covers B1 and B2. The marker follows the selected phase, and the text alternative is present.
- **A2** Covers B3. The nesting in the DOM matches the containment above.
- **A3** Covers B4 and B5. `aria-current` is set exactly on each phase's listed layers.
- **A4** Covers B6. No gradients, shadows, or non-zero radius are introduced.
- **A5** `pnpm run lint && pnpm run build` passes, and route checks are recorded.
