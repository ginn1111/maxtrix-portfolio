---
status: ready
size: M
scope: implement and verify BLOG-2 tracer
owner: ginb
---

# Plan — BLOG-2 D1-backed MDX tracer

1. Inspect Next.js 16 MDX and Cloudflare binding guidance plus existing blog components; lock exact runtime APIs before edits. Evidence: referenced docs and confirmed neighboring patterns. Covers B1-B6.
2. Add focused failing integration checks for migration constraints, published filtering, trusted-manifest matching, and fail-closed lookup. Run focused command and retain red result. Covers A1-A4, A6.
3. Add Wrangler D1 binding, plain SQL schema, and one-post seed. Apply migration to local D1 and verify seeded row plus rejected invalid writes. Covers A1, B2.
4. Add explicit MDX manifest and migrate `building-a-matrix-themed-portfolio` body to MDX. Verify TypeScript/MDX compilation through focused check. Covers B1, B4.
5. Add small Content Registry repository that returns only published rows with safe JSON decoding and manifest availability filtering. Make injected D1 seam testable without direct UI SQL. Covers B3-B5.
6. Adapt archive route and article detail boundary to D1 metadata plus rendered MDX while preserving current shell and public slug. Remove only tracer post from hard-coded public path; leave remaining migration for BLOG-3. Covers A2-A5.
7. Run focused integration suite until green, then `pnpm run lint`. Fix only BLOG-2 findings. Covers A6-A7.
8. Run `pnpm run build` once for final production verification. Review scoped diff and workspace warnings; preserve unrelated changes. Covers A8.
9. Mark this spec and plan `status: completed`, commit only card-scoped implementation and linked artifacts, run Ginflow candidate-baseline harness, then request review with exact verification and artifact-baseline metadata.
