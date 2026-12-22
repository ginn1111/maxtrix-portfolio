import { expect, test } from "@playwright/test";

test("home has the default title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("GIN — AI-assistant Fullstack Developer");
  const description = await page
    .locator('meta[name="description"]')
    .getAttribute("content");
  expect(description).toMatch(/software engineering/i);
  expect(description).toMatch(/AI tools/);
  expect(description).toMatch(/AI agents/);
});

test("detail pages title themselves", async ({ page }) => {
  await page.goto("/projects/0xF8BA76EC53A33182E99877FE0F019014D1675A");
  await expect(page).toHaveTitle(/Gin-harness/);
  await page.goto("/case-studies/0xA1F2B3C4D5E6F7A8B9C0D1E2F3A4B5C6D7E8F9A0");
  await expect(page).toHaveTitle(/AIOZ Stream/);
});

for (const url of ["/projects/nope", "/case-studies/nope", "/no-such-page"]) {
  test(`404 for ${url}`, async ({ page }) => {
    const res = await page.goto(url);
    expect(res?.status()).toBe(404);
    await expect(page.getByText("NODE_NOT_FOUND")).toBeVisible();
  });
}
