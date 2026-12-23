import { expect, test } from "@playwright/test";

// Expectations are hardcoded on purpose: dropping an item from data/*.ts must fail the suite.
const NAV_LINKS = [
  "/specs",
  "/experiences",
  "/case-studies",
  "/projects",
  "/testimonials",
  "/hub",
  "/contact",
];

// Paid engagements listed on /projects, as on live gin1111.dev.
const PAID_PROJECTS = [
  "AIOZ Stream",
  "AIOZ Wallet",
  "AIOZ Global Map",
  "6ixgo",
  "Payme Dashboard",
  "Payme Merchant Dashboard",
  "Payme B2C Sites",
];

const PROJECTS = [
  ...PAID_PROJECTS,
  "Building Project Management",
  "Gin-harness",
  "Freelancer Mobile App",
];

const REMOVED_ROUTES = ["/mdx", "/hub/blog/test-mdx"];

async function detailHrefs(
  page: import("@playwright/test").Page,
  listPath: string,
) {
  await page.goto(listPath);
  const hrefs = await page
    .locator(`main a[href^="${listPath}/"], a[href^="${listPath}/"]`)
    .evaluateAll((els) => [
      ...new Set(els.map((e) => (e as HTMLAnchorElement).getAttribute("href")!)),
    ]);
  return hrefs;
}

test.describe("navigation", () => {
  for (const href of NAV_LINKS) {
    test(`nav link ${href} is rendered and returns 200`, async ({
      page,
      request,
    }) => {
      await page.goto("/");
      await expect(page.locator(`a[href="${href}"]`).first()).toBeAttached();
      const res = await request.get(href);
      expect(res.status()).toBe(200);
    });
  }

  test("landing links to /case-studies", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.locator('main a[href="/case-studies"]').first(),
    ).toBeAttached();
  });
});

test.describe("case studies", () => {
  test("/case-studies lists each case study as a card linking to its section", async ({
    page,
  }) => {
    await page.goto("/case-studies");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "CASE_STUDIES.DAT",
    );
    const cards = page.getByRole("navigation", { name: "Case studies" }).locator("a");
    await expect(cards).toHaveCount(2);
    for (const [id, title] of [
      ["agentic-workflow", "Agentic workflow"],
      ["map-performance", "Map performance"],
    ]) {
      await page.goto("/case-studies");
      await page.locator(`a[href="/case-studies/${id}"]`).click();
      await expect(page).toHaveURL(new RegExp(`/case-studies/${id}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
    }
    for (const title of PAID_PROJECTS) {
      await expect(page.locator("body")).not.toContainText(title);
    }
  });

  test("/workflow redirects to /case-studies", async ({ page, request }) => {
    const res = await request.get("/workflow", { maxRedirects: 0 });
    expect([301, 302, 307, 308]).toContain(res.status());
    expect(new URL(res.headers()["location"], "http://x").pathname).toBe(
      "/case-studies",
    );
    await page.goto("/workflow");
    await expect(page).toHaveURL(/\/case-studies$/);
  });

  test("navigation has a single CASE_STUDIES entry and no WORKFLOW entry", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator('a[href="/workflow"]')).toHaveCount(0);
    await expect(
      page.locator("aside a[href=\"/case-studies\"]", {
        hasText: "CASE_STUDIES",
      }),
    ).toHaveCount(1);
  });

  test("old case study detail ids are not found", async ({ request }) => {
    expect((await request.get("/case-studies/0xDOESNOTEXIST")).status()).toBe(
      404,
    );
    expect(
      (
        await request.get(
          "/case-studies/0xA1F2B3C4D5E6F7A8B9C0D1E2F3A4B5C6D7E8F9A0",
        )
      ).status(),
    ).toBe(404);
  });
});

test.describe("projects", () => {
  test("list shows exactly the projects", async ({
    page,
    request,
  }) => {
    await page.goto("/projects");
    const main = page.locator("body");
    for (const title of PROJECTS) {
      await expect(main).toContainText(title);
    }
    const hrefs = await detailHrefs(page, "/projects");
    expect(hrefs.length).toBe(PROJECTS.length);
    const statuses = await Promise.all(
      hrefs.map(async (href) => [href, (await request.get(href)).status()]),
    );
    for (const [href, status] of statuses) {
      expect(status, String(href)).toBe(200);
    }
  });
});

test.describe("removed routes", () => {
  for (const route of REMOVED_ROUTES) {
    test(`${route} returns 404`, async ({ request }) => {
      expect((await request.get(route)).status()).toBe(404);
    });
  }
});

test.describe("contact", () => {
  async function fill(page: import("@playwright/test").Page) {
    await page.goto("/contact");
    await page.fill("#name", "Test User");
    await page.fill("#email", "test@example.com");
    await page.fill("#subject", "Hello");
    await page.fill("#message", "A message");
    await page.getByRole("button", { name: /EXECUTE_MESSAGE/ }).click();
  }

  test("empty submit shows validation errors", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /EXECUTE_MESSAGE/ }).click();
    await expect(page.getByText("USER_IDENTIFIER cannot be empty")).toBeVisible();
    await expect(page.getByText("RETURN_NODE_ADDR cannot be empty")).toBeVisible();
    await expect(page.getByText("PKT_HEADER cannot be empty")).toBeVisible();
    await expect(page.getByText("DATA_PAYLOAD cannot be empty")).toBeVisible();
  });

  test("API rejects invalid payload with 400", async ({ request }) => {
    const res = await request.post("/api/contact", {
      data: { name: "", email: "nope", subject: "", message: "" },
    });
    expect(res.status()).toBe(400);
    const { errors } = await res.json();
    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
  });

  test("success state", async ({ page }) => {
    await page.route("**/api/contact", (r) =>
      r.fulfill({ status: 200, json: { success: true } }),
    );
    await fill(page);
    await expect(page.getByText("TRANSMISSION_COMPLETE")).toBeVisible();
  });

  test("server error state", async ({ page }) => {
    await page.route("**/api/contact", (r) =>
      r.fulfill({ status: 500, json: { error: "Failed to send email" } }),
    );
    await fill(page);
    await expect(page.getByText("TRANSMISSION_FAILED")).toBeVisible();
  });

  test("rate limit state shows remaining time", async ({ page }) => {
    await page.route("**/api/contact", (r) =>
      r.fulfill({ status: 429, json: { remainingSeconds: 123 } }),
    );
    await fill(page);
    await expect(page.getByText(/wait 123 seconds/)).toBeVisible();
  });
});
