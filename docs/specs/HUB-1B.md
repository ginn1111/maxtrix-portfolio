---
status: approved
scope: shareable Hub views and complete Archive
owner: gin
---

# Spec — HUB-1B Shareable Hub Views and Archive

Source: GitHub issue #7. Parent behavior: GitHub issue #5 and `docs/specs/HUB-1.md`. Depends on HUB-1A.

## Problem

Unified Latest Hub exposes current writing but lacks durable filtered views and one complete historical index. Readers cannot share a Logs-only or Articles-only view, and older entries remain harder to scan.

## Desired behavior

- **B1** Hub must expose normal-link views for `ALL`, `LOGS`, `ARTICLES`, and `ARCHIVE`.
- **B2** View state must live in URL query values: omitted or `latest`, `logs`, `articles`, and `archive`.
- **B3** Logs view must contain only Logs; Articles view must contain only Blog Posts.
- **B4** Archive must include complete public history, including entries also shown in Latest.
- **B5** Archive must group entries by year, then month, with compact date, type, and title rows.
- **B6** Unknown view values must render Latest rather than an error.
- **B7** A valid view with no entries must render concise status text and a `VIEW ALL` link.
- **B8** Hub primary navigation must expose `LATEST` and `ARCHIVE`; `LOG` and `ARTICLE` remain content filters.
- **B9** Views must preserve semantic navigation, keyboard access, visible focus, and responsive layout.

## Inputs / outputs

- Input: HUB-1A normalized public Hub entries.
- Input: optional `view` query value.
- Output: filtered Latest feed or complete grouped Archive.
- Output: ordinary links whose URLs preserve selected view.

## Constraints

- Reuse HUB-1A composition seam; do not duplicate source normalization or relationship logic.
- Keep rendering server-driven and links native. Add no client state solely for filtering.
- Archive is complete history, not an age threshold. Overlap with Latest is intentional.
- Do not implement legacy route redirects or canonical Log share destinations; HUB-1C owns them.
- Do not change Blog storage, Lifecycle State, MDX, D1, engagement, or unrelated workspace changes.

## Acceptance criteria

- [ ] **A1/B1-B3** Normal links expose shareable All, Logs, Articles, and Archive views with correct type filtering.
- [ ] **A2/B4-B5** Archive contains complete public history grouped by year/month with compact date/type/title rows.
- [ ] **A3/B6** Unknown query values render Latest.
- [ ] **A4/B7** Valid empty views render status copy and `VIEW ALL` recovery.
- [ ] **A5/B8-B9** Primary navigation, content filters, focus, keyboard use, and responsive behavior remain clear and accessible.
- [ ] **A6** Focused public-route checks cover query persistence, type filtering, Archive grouping, fallback, and empty state.
- [ ] **A7** `pnpm run lint` passes.
- [ ] **A8** `pnpm run build` passes once during final verification.

## Edge cases

- Missing `view`: render Latest.
- Repeated or malformed query values: resolve deterministically to Latest.
- Empty source set: render recoverable empty state without crashing.
- Year or month with one entry: retain same grouping structure.
