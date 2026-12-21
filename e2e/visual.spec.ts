import { expect, test } from "@playwright/test";

const PAGES = [
  { name: "home", path: "/" },
  { name: "specs", path: "/specs" },
  { name: "experiences", path: "/experiences" },
  { name: "case-studies", path: "/case-studies" },
  { name: "projects", path: "/projects" },
  { name: "workflow", path: "/workflow" },
  { name: "hub", path: "/hub" },
  { name: "contact", path: "/contact" },
];

const VIEWPORTS = [
  { label: "1440x900", width: 1440, height: 900 },
  { label: "390x844", width: 390, height: 844 },
];

// Canvases (background effect) cover the viewport, so they are hidden, not masked.
// The log-feed clock changes every second.
const STYLE = `
  canvas { visibility: hidden !important; }
  [data-log-clock] { visibility: hidden !important; }
`;

test.use({ reducedMotion: "reduce" });

for (const vp of VIEWPORTS) {
  for (const { name, path } of PAGES) {
    test(`${name} @ ${vp.label}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      await page.addStyleTag({ content: STYLE });
      await expect(page).toHaveScreenshot(`${name}-${vp.label}.png`, {
        fullPage: true,
        animations: "disabled",
        maxDiffPixelRatio: 0.01,
      });
    });
  }
}
