import { expect, test, type Page } from "@playwright/test";

const ROUTES = [
  { path: "/projects", count: 10 },
];

const cardWidths = (page: Page, path: string) =>
  page
    .locator(`main a[href^="${path}/"]`)
    .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().width));

for (const { path, count } of ROUTES) {
  test.describe(path, () => {
    test.describe("desktop", () => {
      test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

      test("first card spans both columns, a lone last card does too", async ({
        page,
      }) => {
        await page.goto(path);
        await expect(page.locator(`main a[href^="${path}/"]`)).toHaveCount(count);
        await page.waitForTimeout(500);
        const w = await cardWidths(page, path);
        const half = w.find((x) => x < w[0] - 1);
        expect(half, "a two-column row exists").toBeDefined();
        expect(w[0]).toBeGreaterThan(half! * 1.9);
        // Items after index 0 pair up; a lone last item must be full width.
        const rest = w.length - 1;
        if (rest % 2 === 1) {
          expect(w[w.length - 1]).toBeCloseTo(w[0], 0);
        } else {
          expect(w[w.length - 1]).toBeCloseTo(half!, 0);
        }
      });

      test("header count equals the number of cards", async ({ page }) => {
        await page.goto(path);
        await expect(page.locator("main")).toContainText(
          `NODES_DETECTED: ${String(count).padStart(2, "0")}`,
        );
      });
    });

    test.describe("phone", () => {
      test.use({ viewport: { width: 390, height: 844 } });

      test("every card has the same width", async ({ page }) => {
        await page.goto(path);
        await expect(page.locator(`main a[href^="${path}/"]`)).toHaveCount(count);
        await page.waitForTimeout(500);
        const w = await cardWidths(page, path);
        for (const x of w) expect(x).toBeCloseTo(w[0], 0);
      });
    });
  });
}

test.describe("preview images", () => {
  test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

  test("cards without an image keep the dotted placeholder", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.locator("main [data-preview-placeholder]")).toHaveCount(5);
    await expect(page.locator('main img[alt$=" preview"]')).toHaveCount(5);
  });
});
