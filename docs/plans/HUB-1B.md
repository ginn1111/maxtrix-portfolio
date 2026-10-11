---
status: approved
scope: shareable Hub views and complete Archive execution
owner: ginb
---

# Plan — HUB-1B Shareable Hub Views and Archive

1. Inspect completed HUB-1A composition and current Next.js 16 search-parameter guidance; confirm server-rendered query handling and existing public-route test seam. Covers A1-A6.
2. Add focused failing checks for Logs-only, Articles-only, complete year/month Archive, unknown-query fallback, and recoverable empty state when current harness supports them. Covers A1-A4, A6.
3. Add minimal view parsing and filtering around HUB-1A normalized entries. Keep omitted/`latest` as default and use ordinary links for every view. Covers A1, A3-A5.
4. Add compact complete Archive grouped by year and month, including entries also shown in Latest. Reuse existing destinations and presentation metadata. Covers A2, A5.
5. Update Hub navigation to expose `LATEST` and `ARCHIVE` while keeping `LOGS` and `ARTICLES` as content filters. Verify semantic labels, focus, keyboard use, and responsive behavior. Covers A1, A5.
6. Run focused checks and `pnpm run lint`; inspect scoped diff and fix only HUB-1B failures. Covers A1-A7.
7. Run `pnpm run build` once for final verification. Mark linked artifacts completed, commit scoped changes, run Ginflow candidate-baseline harness, and request review with exact evidence. Covers A8.
