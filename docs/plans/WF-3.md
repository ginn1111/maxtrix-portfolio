---
status: completed
scope: hard limits, motion, and responsive finish execution
owner: ginb
---

# Plan — WF-3 Hard limits, motion, and responsive finish

1. Read the WF-2 section component. Fetch the `AnimatedContent-TS-TW` registry item and confirm its dependencies are only gsap and its reduced-motion behavior. Covers A2, A3.
2. Add the hard-limits data and section. Covers A1.
3. Install `AnimatedContent` via the registry URL and wrap sections 1–4 (once, 12px, 0.4s). Add the tab cross-fade with reserved height and a reduced-motion guard. Covers A2, A3.
4. Add responsive rules: single column at 375px, and in-frame scroll with `mask-image` fade for wide figures. Covers A4.
5. Delete `sketches/`. Covers A5.
6. Run `pnpm run lint`. Run `pnpm run build && pnpm run start`, then check in headless Chromium at 1280 and 375, plus reduced motion. Covers A1–A6.
7. Mark spec and plan completed, commit scoped work, run the harness, and request review with evidence.
