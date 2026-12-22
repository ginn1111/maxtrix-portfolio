import { expect, test } from "@playwright/test";
import { EXPERIENCES } from "../data/experiences";

function yoe() {
  const now = new Date();
  let m = 0;
  for (const e of EXPERIENCES) {
    if (e.includeInYOE === false) continue;
    m += Math.max(
      0,
      ((e.endDate ?? now).getFullYear() - e.startDate.getFullYear()) * 12 +
        ((e.endDate ?? now).getMonth() - e.startDate.getMonth()),
    );
  }
  return (m / 12).toFixed(0);
}

test("AC-29: repeats are aria-hidden, names exposed once, YOE unchanged", async ({
  page,
}) => {
  await page.goto("/experiences");
  await expect(page.getByText(`[UPTIME: +${yoe()}YOE]`)).toBeVisible();
  const strip = page.getByTestId("chip-strip").first();
  await expect(strip.locator("[data-chip-copy='1']")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  const first = EXPERIENCES[0].tech[0];
  await expect(
    strip.getByRole("listitem").filter({ hasText: first }),
  ).toHaveCount(1);
  await expect(strip.getByTestId("chip").first().locator("span")).toHaveText(
    first.slice(0, 2).toUpperCase(),
  );
});

test("AC-29: reduced motion is static, wraps, every chip visible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/experiences");
  const strip = page.getByTestId("chip-strip").first();
  await strip.scrollIntoViewIfNeeded();
  const chips = strip.getByTestId("chip");
  const n = await chips.count();
  const sb = (await strip.boundingBox())!;
  for (let i = 0; i < n; i++) {
    const b = (await chips.nth(i).boundingBox())!;
    expect(b.x).toBeGreaterThanOrEqual(sb.x - 1);
    expect(b.x + b.width).toBeLessThanOrEqual(sb.x + sb.width + 1);
  }
  await expect(strip.locator("[data-chip-copy='1']")).toBeHidden();
});

test("AC-30: Specs YOE badge equals the value from Experience data", async ({
  page,
}) => {
  await page.goto("/specs");
  await expect(page.getByText(`+${yoe()}YOE`)).toBeVisible();
});

test("AC-30: live bio wording", async ({ page }) => {
  await page.goto("/specs");
  await expect(
    page.getByText(
      "I build agentic workflows that multiply my productivity across the entire SDLC.",
    ),
  ).toBeVisible();
  await expect(
    page.getByText(
      "deepening my frontend expertise and strengthening my backend foundation.",
    ),
  ).toBeVisible();
});
