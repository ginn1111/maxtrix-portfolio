import { expect, test, type Page } from "@playwright/test";

// Software WebGL is slow on busy CI machines.
test.describe.configure({ timeout: 120_000 });

const NO_WEBGL = () => {
  const original = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (
    this: HTMLCanvasElement,
    type: string,
    ...rest: unknown[]
  ) {
    if (/webgl/i.test(type)) return null;
    return (original as (...a: unknown[]) => unknown).call(this, type, ...rest);
  } as typeof original;
};

async function box(page: Page, testId: string) {
  const b = await page.getByTestId(testId).boundingBox();
  if (!b) throw new Error(`${testId} has no box`);
  return b;
}

test("AC-12: Lanyard canvas replaces the portrait, text rows stay, name kept", async ({
  page,
}) => {
  await page.goto("/specs");
  const portrait = page.getByTestId("portrait");
  await expect(portrait.locator("canvas")).toHaveCount(1);
  await expect(portrait.getByRole("img", { name: "Portrait of Gin" })).toHaveCount(1);
  for (const label of ["DESIGNATION:", "STACKS:", "LANGUAGES:", "SOCIALS:", "CONTACT:"]) {
    await expect(page.getByText(label)).toBeVisible();
  }
  await expect(page.getByRole("link", { name: "GitHub" })).toBeVisible();
});

test("AC-12: server-rendered placeholder has the same size as the badge", async ({
  page,
  browser,
  baseURL,
}) => {
  await page.goto("/specs");
  await expect(page.getByTestId("portrait").locator("canvas")).toHaveCount(1);
  const live = await box(page, "portrait");

  const noJs = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const p = await noJs.newPage();
  await p.goto("/specs");
  const ssr = await box(p, "portrait");
  await noJs.close();

  expect(ssr.width).toBeGreaterThan(100);
  expect(ssr.width).toBeCloseTo(live.width, 0);
  expect(ssr.height).toBeCloseTo(live.height, 0);
});

test("AC-13: with WebGL disabled /specs shows the static badge", async ({ page }) => {
  await page.addInitScript(NO_WEBGL);
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto("/specs");
  await page.waitForLoadState("networkidle");
  const img = page.getByRole("img", { name: "Portrait of Gin" });
  await expect(img).toBeVisible();
  await expect(img).toHaveAttribute("src", /matrix-badge-front/);
  await expect(page.locator("main canvas")).toHaveCount(0);
  expect(errors).toEqual([]);
});

for (const path of ["/", "/projects", "/hub"]) {
  test(`AC-13: ${path} loads no three.js`, async ({ page }) => {
    const offenders: string[] = [];
    const pending: Promise<void>[] = [];
    page.on("response", (res) => {
      if (!/javascript/.test(res.headers()["content-type"] ?? "")) return;
      pending.push(
        res.text().then((t) => {
          if (t.includes("WebGLRenderer")) offenders.push(res.url());
        }),
      );
    });
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    await Promise.all(pending);
    expect(offenders).toEqual([]);
  });
}

test("AC-14: at 390px the badge sits inside the profile card, no sideways scroll", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/specs");
  await expect(page.getByTestId("portrait").locator("canvas")).toHaveCount(1);
  const card = await box(page, "profile-card");
  const badge = await box(page, "portrait");
  expect(badge.x).toBeGreaterThanOrEqual(card.x);
  expect(badge.y).toBeGreaterThanOrEqual(card.y);
  expect(badge.x + badge.width).toBeLessThanOrEqual(card.x + card.width + 0.5);
  expect(badge.y + badge.height).toBeLessThanOrEqual(card.y + card.height + 0.5);
  const { sw, cw } = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  expect(sw).toBe(cw);
});
