import { expect, test } from "@playwright/test";

const ROUTES = [
  { path: "/projects", count: 3 },
  { path: "/case-studies", count: 7 },
];

for (const { path, count } of ROUTES) {
  const cards = (page: import("@playwright/test").Page) =>
    page.locator(`main a[href^="${path}/"]`);

  test.describe(path, () => {
    test.describe("phone, JavaScript disabled", () => {
      test.use({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });

      test("first render is one stacked column", async ({ page }) => {
        await page.goto(path);
        await expect(cards(page)).toHaveCount(count);
        const boxes = await cards(page).evaluateAll((els) =>
          els.map((el) => {
            const r = el.getBoundingClientRect();
            return { left: r.left, top: r.top, bottom: r.bottom };
          }),
        );
        for (let i = 1; i < boxes.length; i++) {
          expect(boxes[i].left).toBeCloseTo(boxes[0].left, 0);
          expect(boxes[i].top).toBeGreaterThanOrEqual(boxes[i - 1].bottom - 0.5);
        }
      });
    });

    test.describe("phone, JavaScript enabled", () => {
      test.use({ viewport: { width: 390, height: 844 } });

      test("no sideways scroll and still one column", async ({ page }) => {
        await page.goto(path);
        await expect(cards(page)).toHaveCount(count);
        await page.waitForTimeout(500);
        const overflow = await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        );
        expect(overflow).toBeLessThanOrEqual(0);
        const lefts = await cards(page).evaluateAll((els) =>
          els.map((el) => Math.round(el.getBoundingClientRect().left)),
        );
        expect(new Set(lefts).size).toBe(1);
      });
    });

    test.describe("desktop", () => {
      test.use({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });

      test("keyboard reaches a card and Enter opens its detail page", async ({
        page,
      }) => {
        await page.goto(path);
        await expect(cards(page)).toHaveCount(count);
        const first = (await cards(page).first().getAttribute("href"))!;
        let focused = false;
        for (let i = 0; i < 40 && !focused; i++) {
          await page.keyboard.press("Tab");
          focused = await page.evaluate(
            (p) =>
              document.activeElement?.tagName === "A" &&
              (document.activeElement.getAttribute("href") ?? "").startsWith(
                `${p}/`,
              ),
            path,
          );
        }
        expect(focused).toBe(true);
        const href = await page.evaluate(() =>
          document.activeElement!.getAttribute("href"),
        );
        expect(href).toBe(first);
        await page.keyboard.press("Enter");
        await expect(page).toHaveURL(new RegExp(`${path}/${first.split("/").pop()}$`));
      });

      test("hovering a card does not move it with reduced motion", async ({
        page,
      }) => {
        await page.goto(path);
        const card = cards(page).first();
        await card.scrollIntoViewIfNeeded();
        const before = await card.boundingBox();
        const b = before!;
        await page.mouse.move(b.x + b.width / 3, b.y + b.height / 3);
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 5 });
        await page.waitForTimeout(500);
        expect(await card.boundingBox()).toEqual(before);
      });
    });
  });
}
