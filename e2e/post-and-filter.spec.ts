import { expect, test, type Page } from "@playwright/test";

// Keyboard activation: a card's scanline overlay can intercept pointer clicks on the filter bar.
async function pressFilter(page: Page, name: string) {
  const button = page.getByRole("button", { name, exact: true });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-pressed", "true");
}

const TAGS = [
  "portfolio",
  "next.js",
  "css",
  "animation",
  "typescript",
  "architecture",
  "ai agents",
  "workflow",
];

test("blog lists 4 posts and every tag filter shows one", async ({ page }) => {
  await page.goto("/hub/blog");
  const cards = page.locator('a[href^="/hub/blog/"]');
  await expect(cards).toHaveCount(4);
  const names = (await page.locator("button[aria-pressed]").allTextContents()).map(
    (t) => t.trim()
  );
  expect(names).toEqual(["all", ...TAGS]);
  for (const name of names) {
    await pressFilter(page, name);
    expect(await cards.count()).toBeGreaterThanOrEqual(1);
  }
  await pressFilter(page, "all");
  await expect(cards).toHaveCount(4);
});

test("post 004 page renders title and four sections", async ({ page }) => {
  const res = await page.goto("/hub/blog/how-i-ship-with-agents");
  expect(res?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: "How I Ship With Agents" })
  ).toBeVisible();
  for (const h of [
    "FOUR PHASES, ONE ORDER",
    "WHO OWNS WHAT",
    "THE SYSTEM BOUNDARY",
    "THE HARNESS THAT ENFORCES IT",
  ]) {
    await expect(page.getByRole("heading", { name: h })).toBeVisible();
  }
});

test("hub shows blog count of 4", async ({ page }) => {
  await page.goto("/hub");
  await expect(page.getByText("CHANNEL: BLOG // NODES: 04")).toBeVisible();
});
