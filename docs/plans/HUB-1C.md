---
status: approved
scope: canonical legacy Hub and Log links execution
owner: ginb
---

# Plan — HUB-1C Canonical Legacy Hub and Log Links

1. Inspect completed HUB-1A relationship contract, current Log routes/share control, and Next.js 16 redirect/not-found guidance. Confirm existing public-route test seam. Covers A1-A7.
2. Add focused failing checks for legacy index destinations, mapped permanent redirects, standalone fragment redirects, unknown-slug not-found behavior, and canonical share URLs when current harness supports them. Covers A1-A3, A5-A7.
3. Add one canonical Log destination helper using only explicit relationships validated against public Blog Posts. Reuse it from route and share behavior. Covers A2-A3, A5-A6.
4. Replace legacy index pages with framework-native redirects to filtered Hub URLs; preserve existing Blog detail pages. Covers A1, A4.
5. Replace Log detail rendering with mapped permanent redirect, standalone Hub-fragment redirect, or not-found behavior. Update sharing to use same destination contract. Covers A2-A6.
6. Run focused checks and `pnpm run lint`; inspect scoped diff and fix only HUB-1C failures. Covers A1-A8.
7. Run `pnpm run build` once for final verification. Mark linked artifacts completed, commit scoped changes, run Ginflow candidate-baseline harness, and request review with exact evidence. Covers A9.
