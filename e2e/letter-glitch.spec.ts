import { expect, test } from "@playwright/test";

// The background layer from app/shared/index.tsx; other canvases (Lanyard) are not it.
const BG = 'div[aria-hidden="true"].fixed canvas';

const PAGES = [
  "/",
  "/specs",
  "/experiences",
  "/case-studies",
  "/projects",
  "/workflow",
  "/testimonials",
  "/hub",
  "/contact",
];

for (const path of PAGES) {
  test(`${path}: one aria-hidden background canvas that passes clicks through`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(page.locator(BG)).toHaveCount(1);

    // A nav link under the background receives the click and navigates.
    const target = path === "/contact" ? "/specs" : "/contact";
    await page.locator(`aside a[href="${target}"]`).click();
    await expect(page).toHaveURL(new RegExp(`${target}$`));
  });

  test(`${path}: no sideways scroll at 390px`, async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto(path);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    expect(scrollWidth).toBe(clientWidth);
    await context.close();
  });
}

test("background layer sits behind the content and is not hit-testable", async ({
  page,
}) => {
  await page.goto("/");
  const hit = await page.evaluate(() => {
    const el = document.elementFromPoint(
      window.innerWidth - 20,
      window.innerHeight / 2,
    );
    return el?.tagName;
  });
  expect(hit).not.toBe("CANVAS");
  const canvasBox = await page.locator(BG).boundingBox();
  const vp = page.viewportSize()!;
  expect(canvasBox).toMatchObject({ x: 0, y: 0, width: vp.width, height: vp.height });
});

test("client-side navigation keeps the same canvas element", async ({ page }) => {
  await page.goto("/");
  const handle = await page.locator(BG).elementHandle();
  await page.locator('aside a[href="/specs"]').click();
  await expect(page).toHaveURL(/\/specs$/);
  expect(await handle!.evaluate((el) => el.isConnected)).toBe(true);
  await expect(page.locator(BG)).toHaveCount(1);
});

test("without WebGL the home page logs no console errors", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...rest: unknown[]
    ) {
      if (type === "webgl" || type === "webgl2" || type === "experimental-webgl")
        return null;
      return (original as (...a: unknown[]) => unknown).call(this, type, ...rest);
    } as typeof original;
  });
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") problems.push(m.text());
  });
  page.on("pageerror", (e) => problems.push(e.message));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect(problems).toEqual([]);
});
