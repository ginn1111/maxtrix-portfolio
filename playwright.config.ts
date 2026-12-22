import { defineConfig } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);

// Screenshot baselines (e2e/visual.spec.ts-snapshots) are committed for darwin.
// Update them ONLY on purpose, when a page's look changed deliberately:
//   pnpm run test:e2e:update
// Never update them to silence an unexpected diff, and never raise maxDiffPixelRatio.
// Serves the production build. Build first via `pnpm run test:e2e`.
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  retries: 0,
  reporter: "list",
  use: { baseURL: `http://localhost:${PORT}` },
  webServer: {
    command: `pnpm exec next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
