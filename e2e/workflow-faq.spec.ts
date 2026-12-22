import { expect, test } from "@playwright/test";

const FIRST = "Why not just prompt the agent and review the result?";
const FIRST_ANSWER =
  "A raw prompt does not fix the workspace, requirements, risk or proof. The agent fills those gaps with guesses. The phases and the card settle them before code is touched.";
const LAST_ANSWER =
  "No, it is early and contracts may change. A Decision review TUI, gateway notifications and merge request publishing are not built yet.";

test.describe("workflow FAQ", () => {
  test("05 / FAQ lists seven questions, answers hidden until opened", async ({
    page,
  }) => {
    await page.goto("/workflow");
    await expect(
      page.getByRole("heading", { name: "Questions people ask" }),
    ).toBeVisible();
    await expect(page.getByText("05 / FAQ")).toBeVisible();
    await expect(page.getByTestId("faq-item")).toHaveCount(7);
    await expect(page.getByText(FIRST_ANSWER)).toBeHidden();
  });

  for (const key of ["Enter", "Space"]) {
    test(`${key} on a question opens its answer`, async ({ page }) => {
      await page.goto("/workflow");
      const q = page.getByText(FIRST, { exact: true });
      await q.scrollIntoViewIfNeeded();
      await page.locator("summary", { hasText: FIRST }).focus();
      await page.keyboard.press(key);
      await expect(page.getByText(FIRST_ANSWER)).toBeVisible();
      await page.keyboard.press(key);
      await expect(page.getByText(FIRST_ANSWER)).toBeHidden();
    });
  }

  test("last answer matches live copy", async ({ page }) => {
    await page.goto("/workflow");
    await page.locator("summary", { hasText: "Is it finished?" }).click();
    await expect(page.getByText(LAST_ANSWER)).toBeVisible();
  });
});
