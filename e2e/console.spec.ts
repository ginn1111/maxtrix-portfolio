import { expect, test } from "@playwright/test";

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
  test(`no console errors or hydration warnings on ${path}`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (msg) => {
      const text = msg.text();
      if (msg.type() === "error" || /hydrat/i.test(text)) {
        problems.push(`${msg.type()}: ${text}`);
      }
    });
    page.on("pageerror", (err) => problems.push(`pageerror: ${err.message}`));

    await page.goto(path);
    await page.waitForLoadState("networkidle");

    expect(problems).toEqual([]);
  });
}
