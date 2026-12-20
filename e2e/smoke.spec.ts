import { expect, test } from "@playwright/test";

// Expectations are hardcoded on purpose: dropping an item from data/*.ts must fail the suite.
const NAV_LINKS = [
  "/specs",
  "/experiences",
  "/case-studies",
  "/projects",
  "/workflow",
  "/testimonials",
  "/hub",
  "/contact",
];

const PROJECTS = [
  "Building Project Management",
  "Gin-harness",
  "Freelancer Mobile App",
];

const CASE_STUDIES = [
  "AIOZ Stream",
  "AIOZ Wallet",
  "AIOZ Global Map",
  "6ixgo",
  "YRISM VN Marketplace",
  "Payme Dashboard",
  "Payme Merchant Dashboard",
  "Payme B2C Sites",
  "Canalis Club Loyalty App",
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
  test("list shows every case study with a working detail page", async ({
    page,
    request,
  }) => {
    await page.goto("/case-studies");
    const body = page.locator("body");
    for (const title of CASE_STUDIES) {
      await expect(body).toContainText(title);
    }
    const hrefs = await detailHrefs(page, "/case-studies");
    expect(hrefs.length).toBeGreaterThanOrEqual(CASE_STUDIES.length);
    for (const href of hrefs) {
      expect((await request.get(href)).status(), href).toBe(200);
    }
  });

  test("detail page renders title", async ({ page }) => {
    const [first] = await detailHrefs(page, "/case-studies");
    await page.goto(first);
    await expect(page.locator("h1").first()).toBeVisible();
  });

  test("unknown id is not found", async ({ request }) => {
    expect((await request.get("/case-studies/0xDOESNOTEXIST")).status()).toBe(
      404,
    );
  });
});

test.describe("projects", () => {
  test("list shows exactly the projects, no case studies", async ({
    page,
    request,
  }) => {
    await page.goto("/projects");
    const main = page.locator("body");
    for (const title of PROJECTS) {
      await expect(main).toContainText(title);
    }
    for (const title of CASE_STUDIES) {
      await expect(main).not.toContainText(title);
    }
    const hrefs = await detailHrefs(page, "/projects");
    expect(hrefs.length).toBe(PROJECTS.length);
    for (const href of hrefs) {
      expect((await request.get(href)).status(), href).toBe(200);
    }
  });

  test("case study ids are not reachable under /projects", async ({
    page,
    request,
  }) => {
    // Ids are shared by data coincidence; only ids that are not Projects must 404.
    const projectIds = new Set(
      (await detailHrefs(page, "/projects")).map((h) => h.split("/").pop()),
    );
    for (const href of await detailHrefs(page, "/case-studies")) {
      const id = href.split("/").pop();
      if (projectIds.has(id)) continue;
      expect((await request.get(`/projects/${id}`)).status()).toBe(404);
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
