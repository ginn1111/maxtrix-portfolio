import { expect, test } from "@playwright/test";

const WHAT_IT_IS =
  "gin-harness is the rule layer around Hermes agents: the ginflow skill, ginflow-gate and a routing core. It decides what an agent may do and what proof it must leave.";
const HOW =
  "Work moves Discovery, Shaping, Execution, Decision. Agents only write code inside a Kanban card, in an isolated worktree, inside the card scope. Gin approves between phases.";
const PROBLEMS = [
  "Agents invent requirements: work needs a spec and card first",
  "Scope creep: a card fixes the scope, one active card per workspace",
  "Fake done: no completion without fresh lint and build evidence",
  "Stale docs: ginflow-gate blocks when linked artifacts drift",
  "Risky actions: agents never push; gin merges by hand",
];

test.describe("workflow graphs", () => {
  test("04 / HARNESS shows live copy and the five problems", async ({
    page,
  }) => {
    await page.goto("/workflow");
    await expect(
      page.getByRole("heading", { name: "Gin harness" }),
    ).toBeVisible();
    await expect(page.getByText("04 / HARNESS")).toBeVisible();
    await expect(page.getByText("WHAT IT IS", { exact: true })).toBeVisible();
    await expect(page.getByText(WHAT_IT_IS)).toBeVisible();
    await expect(page.getByText("HOW THE WORKFLOW RUNS")).toBeVisible();
    await expect(page.getByText(HOW)).toBeVisible();
    await expect(page.getByText("WHAT IT SOLVES")).toBeVisible();
    for (const p of PROBLEMS) await expect(page.getByText(p)).toBeVisible();
    await expect(page.getByText("04 / LIMITS")).toHaveCount(0);
    await expect(page.getByText("06 / LIMITS")).toBeVisible();
  });

  test("picking a phase moves the highlight in table and both graphs", async ({
    page,
  }) => {
    await page.goto("/workflow");
    const harness = page.getByTestId("harness-graph");
    const boundary = page.getByTestId("boundary-graph");
    await expect(harness.locator('[data-lit="true"]')).toHaveCount(1);
    await expect(harness.locator('[data-node="discovery"]')).toHaveAttribute(
      "data-lit",
      "true",
    );
    await expect(boundary.locator('[data-node="workers"]')).toHaveAttribute(
      "data-lit",
      "false",
    );

    await page.getByRole("tab", { name: /Execution/ }).click();
    await expect(harness.locator('[data-node="execution"]')).toHaveAttribute(
      "data-lit",
      "true",
    );
    await expect(harness.locator('[data-node="discovery"]')).toHaveAttribute(
      "data-lit",
      "false",
    );
    await expect(boundary.locator('[data-node="workers"]')).toHaveAttribute(
      "data-lit",
      "true",
    );
    await expect(boundary.locator('[data-node="human"]')).toHaveAttribute(
      "data-lit",
      "false",
    );
    await expect(page.getByTestId("owner-marker")).toHaveText("▲");
    // Highlight also exposed as text/ARIA.
    await expect(
      page.getByRole("img", { name: /Gin harness graph.*Execution/ }),
    ).toBeVisible();
    await expect(
      page
        .getByRole("list", { name: "Harness steps" })
        .locator("[aria-current]"),
    ).toContainText(["Execution", "ginflow-gate"]);
  });

  test("a dragged node returns to its place", async ({ page }) => {
    await page.goto("/workflow");
    const node = page
      .getByTestId("harness-graph")
      .locator('[data-node="shaping"]');
    await node.scrollIntoViewIfNeeded();
    // Wait out the reveal animation and fitView so the box is settled.
    let last = "";
    await expect
      .poll(async () => {
        const cur = JSON.stringify(await node.boundingBox());
        const same = cur === last;
        last = cur;
        return same;
      })
      .toBe(true);
    const before = (await node.boundingBox())!;
    const x = before.x + before.width / 2;
    const y = before.y + before.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 60, y + 40, { steps: 6 });
    await page.mouse.up();
    const after = (await node.boundingBox())!;
    expect(Math.abs(after.x - before.x)).toBeLessThan(1);
    expect(Math.abs(after.y - before.y)).toBeLessThan(1);
  });

  test("no sideways scroll at 390px", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/workflow");
    await page.waitForLoadState("networkidle");
    const over = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(over).toBeLessThanOrEqual(0);
  });

  test("the home page loads no React Flow code", async ({ page }) => {
    const bodies: string[] = [];
    page.on("response", async (r) => {
      const type = r.headers()["content-type"] ?? "";
      if (type.includes("javascript")) bodies.push(await r.text());
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    expect(bodies.length).toBeGreaterThan(0);
    for (const b of bodies) {
      expect(b).not.toMatch(/react-flow|xyflow/i);
    }
  });

  test("reduced motion: edges are not animated", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/workflow");
    await expect(page.getByTestId("harness-graph")).toBeVisible();
    await expect(page.locator(".react-flow__edge.animated")).toHaveCount(0);
    await ctx.close();
  });
});
