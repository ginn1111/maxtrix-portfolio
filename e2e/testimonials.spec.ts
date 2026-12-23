import { expect, test } from "@playwright/test";

const names = ["Quyen Ho", "DaoPVT", "Anonymous", "Pinky", "Hoang Nguyen"];

for (const viewport of [{ width: 375, height: 700 }, { width: 1440, height: 900 }]) {
  test(`cards alone fill the content area at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/testimonials");
    const deck = page.getByTestId("testimonial-deck");
    await expect(page.locator("main button")).toHaveCount(0);
    const bounds = await deck.evaluate((el) => {
      const main = getComputedStyle(el.closest("main")!);
      return {
        width: el.clientWidth,
        available: el.parentElement!.clientWidth,
        height: el.clientHeight,
        expected: innerHeight - parseFloat(main.paddingTop) - parseFloat(main.paddingBottom),
      };
    });
    expect(bounds.width).toBe(bounds.available);
    expect(bounds.height).toBeCloseTo(bounds.expected, 0);
    const stack = page.getByRole("region", { name: "Testimonials" });
    const front = deck.locator('[data-active="true"]');
    await expect(deck.locator('[data-testid="testimonial-card"]:visible')).toHaveCount(4);
    await expect.poll(async () => (await front.boundingBox())!.width).toBeLessThan(
      Math.min(bounds.width, 541),
    );
    if (viewport.width === 1440) {
      expect((await front.boundingBox())!.width).toBeLessThan(bounds.width * 0.75);
    }
    for (const name of names) {
      const active = deck.locator('[data-active="true"]');
      await expect(active).toContainText(name);
      await expect(active).toBeVisible();
      expect(await active.evaluate(el => el.scrollHeight <= el.clientHeight)).toBe(true);
      await stack.press("ArrowRight");
    }
    await expect(deck.locator('[data-active="true"]')).toContainText(names[0]);
    await stack.press("ArrowLeft");
    await expect(deck.locator('[data-active="true"]')).toContainText(names[4]);
  });
}

test("automatically swaps the front testimonial", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/testimonials");
  await expect(page.locator('[data-active="true"]')).toContainText("DaoPVT", { timeout: 11000 });
});
