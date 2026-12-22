import { expect, test } from "@playwright/test";

const NAV = [
  { href: "/specs", label: "USER_SPECS" },
  { href: "/experiences", label: "EXPERIENCES" },
  { href: "/case-studies", label: "CASE_STUDIES" },
  { href: "/projects", label: "PROJECTS" },
  { href: "/workflow", label: "WORKFLOW" },
  { href: "/testimonials", label: "TESTIMONIALS" },
  { href: "/hub", label: "HUB" },
  { href: "/contact", label: "CONTACT" },
];

test.describe("phone", () => {
  test.use({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });

  for (const { href, label } of NAV) {
    test(`${href}: no sideways scroll, header names the page`, async ({
      page,
    }) => {
      await page.goto(href);
      await expect(page.getByTestId("current-page")).toHaveText(label);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }

  test("detail route shows its list route's name", async ({ page }) => {
    await page.goto("/case-studies");
    const href = await page
      .locator('main a[href^="/case-studies/"]')
      .first()
      .getAttribute("href");
    await page.goto(href!);
    await expect(page.getByTestId("current-page")).toHaveText("CASE_STUDIES");
  });

  test("expanded state toggles and panel lists every nav item", async ({
    page,
  }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "menu" });
    const panel = page.getByRole("dialog", { name: "Site navigation" });
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toBeHidden();
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toBeVisible();
    for (const { href, label } of NAV) {
      await expect(panel.locator(`a[href="${href}"]`)).toHaveText(label);
    }
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(panel).toBeHidden();
  });

  test("panel traps focus", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "menu" });
    const panel = page.getByRole("dialog", { name: "Site navigation" });
    await button.click();
    const inPanel = () =>
      page.evaluate(() =>
        document
          .querySelector('[role="dialog"]')!
          .contains(document.activeElement),
      );
    for (let i = 0; i < NAV.length + 3; i++) {
      await page.keyboard.press("Tab");
      expect(await inPanel()).toBe(true);
    }
    for (let i = 0; i < NAV.length + 3; i++) {
      await page.keyboard.press("Shift+Tab");
      expect(await inPanel()).toBe(true);
    }
    await expect(panel).toBeVisible();
  });

  test("Escape closes the panel and focuses the button", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "menu" });
    await button.click();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
  });

  test("picking a page navigates and closes the panel", async ({ page }) => {
    await page.goto("/");
    const button = page.getByRole("button", { name: "menu" });
    await button.click();
    await page.getByRole("dialog").locator('a[href="/case-studies"]').click();
    await expect(page).toHaveURL(/\/case-studies$/);
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
  });
});

test.describe("desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("sidebar renders, menu button does not", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("aside")).toBeVisible();
    await expect(page.getByRole("button", { name: "menu" })).toBeHidden();
  });
});
