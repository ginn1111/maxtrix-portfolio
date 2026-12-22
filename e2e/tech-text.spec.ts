import { expect, test } from "@playwright/test";

const HEADLINE = "How I ship with agents.";
const SUBLINE = "I own intent and every gate; Hermes runs the rest.";

test.describe("workflow hero", () => {
  test("exactly one h1 named by the headline, subline visible", async ({
    page,
  }) => {
    await page.goto("/workflow");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
      HEADLINE,
      { exact: true } as never,
    );
    await expect(page.locator("h1 canvas")).toHaveCount(1);
    await expect(page.getByText(SUBLINE)).toBeVisible();
  });

  for (const vp of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    test(`kanban snapshot below hero, rows uncropped @ ${vp.width}`, async ({
      page,
    }) => {
      await page.setViewportSize(vp);
      await page.goto("/workflow");
      const hero = await page.locator("h1").boundingBox();
      const rows = page.getByTestId("board-row");
      expect(await rows.count()).toBeGreaterThan(0);
      const first = await rows.first().boundingBox();
      expect(first!.y).toBeGreaterThanOrEqual(hero!.y + hero!.height);
      const cropped = await rows.evaluateAll((els) =>
        els.filter((e) => e.scrollWidth > e.clientWidth).length,
      );
      expect(cropped).toBe(0);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("headline fits the viewport at 390px, reduced motion shows finished drawing", async ({
    browser,
  }) => {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: "reduce",
    });
    const page = await ctx.newPage();
    await page.goto("/workflow");
    const box = await page.locator("h1").boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390);
    // finished drawing: canvas has ink without waiting for a typing intro
    await expect
      .poll(() =>
        page.locator("h1 canvas").evaluate((c: HTMLCanvasElement) => {
          const d = c
            .getContext("2d")!
            .getImageData(0, 0, c.width, c.height).data;
          for (let i = 3; i < d.length; i += 4) if (d[i] > 0) return true;
          return false;
        }),
      )
      .toBe(true);
    await ctx.close();
  });
});
