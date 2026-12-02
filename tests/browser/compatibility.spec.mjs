import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = [
  "/",
  "/services/",
  "/services/family-visas/",
  "/services/skilled-worker/",
  "/services/asylum/",
  "/services/appeals/",
  "/services/settlement/",
  "/services/citizenship/",
  "/services/student-visas/",
  "/services/visitor-visas/",
  "/services/eu-settlement/",
  "/services/detention-bail/",
  "/services/divorce-family/",
  "/about/",
  "/fees/",
  "/contact/",
  "/consultation/",
  "/testimonials/",
  "/insights/",
  "/guides/preparing-for-consultation/",
  "/privacy/",
  "/pay-online/",
  "/accessibility/",
  "/cookies/",
  "/complaints/",
  "/legal/",
];
for (const route of routes) {
  test(`WCAG 2.2 AA, local assets and desktop layout: ${route}`, async ({
    page,
  }) => {
    const errors = [];
    const external = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (req) => {
      if (!new URL(req.url()).hostname.match(/^(127\.0\.0\.1|localhost)$/))
        external.push(req.url());
    });
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.fonts.size)).toBeGreaterThan(0);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    ).toBe(true);
    expect(
      await page.evaluate(() => document.fonts.check('16px "Open Sans"')),
    ).toBe(true);
    expect(
      await page.evaluate(() =>
        document.fonts.check('24px "Playfair Display"'),
      ),
    ).toBe(true);
    expect(errors).toEqual([]);
    await expect(page.locator("body")).toHaveCSS("font-family", /Open Sans/);
    expect(external).toEqual([]);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  });
}
for (const route of [
  "/",
  "/services/",
  "/fees/",
  "/contact/",
  "/consultation/",
  "/pay-online/",
])
  for (const width of [320, 375, 768])
    test(`Reflow and WCAG at ${width}px: ${route}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.fonts.size)).toBeGreaterThan(0);
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
      ).toBe(true);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(result.violations).toEqual([]);
    });
test("keyboard skip link and accessible mobile menu", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeFocused();
});
test("enquiry errors announced, linked and keyboard reachable", async ({
  page,
}) => {
  await page.goto("/contact/");
  await page.getByRole("button", { name: "Prepare my email enquiry" }).click();
  const summary = page.locator("#error-summary");
  await expect(summary).toBeVisible();
  await expect(summary).toBeFocused();
  await summary.getByRole("link").first().click();
  await expect(page.getByLabel("Your name (required)")).toBeFocused();
  await expect(page.locator("#name")).toHaveAttribute("aria-invalid", "true");
});
test("service search, no-match state and consultation preselection", async ({
  page,
}) => {
  await page.goto("/services/");
  await page.getByRole("searchbox").fill("student");
  await expect(page.locator(".service-card:visible")).toHaveCount(1);
  await page.getByRole("searchbox").fill("xyz no route");
  await expect(page.locator("#no-results")).toBeVisible();
  await page.goto("/consultation/?service=family-visas&type=in-person");
  await expect(page.locator("#service")).toHaveValue("family-visas");
  await expect(page.locator("#type")).toHaveValue("in-person");
});
test("video loads only after consent and can be unloaded", async ({ page }) => {
  await page.route("https://www.youtube-nocookie.com/**", (route) =>
    route.fulfill({
      body: "<!doctype html><title>Test video player</title><p>Mock player</p>",
      contentType: "text/html",
    }),
  );
  await page.goto("/insights/");
  await expect(page.locator("iframe")).toHaveCount(0);
  await page
    .getByRole("button", {
      name: "Allow YouTube and load video 1",
      exact: true,
    })
    .click();
  await expect(page.locator("iframe")).toHaveCount(1);
  await page
    .getByRole("button", { name: "Stop and unload YouTube video" })
    .click();
  await expect(page.locator("iframe")).toHaveCount(0);
  await expect(
    page.getByRole("button", {
      name: "Allow YouTube and load video 1",
      exact: true,
    }),
  ).toBeFocused();
});
test("text-spacing override does not cause horizontal scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/consultation/");
  await page.addStyleTag({
    content:
      "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}",
  });
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <=
        document.documentElement.clientWidth,
    ),
  ).toBe(true);
  await expect(
    page.getByRole("button", { name: "Prepare my email enquiry" }),
  ).toBeVisible();
});

for (const palette of ["green", "navy"])
  for (const width of [320, 375, 1366])
    test(`${palette} palette contrast and reflow at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/?palette=${palette}`);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("html")).toHaveAttribute(
        "data-palette",
        palette,
      );
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
      ).toBe(true);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
    });
test("new navy palette is default and green review links preserve service choices", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-palette", "navy");
  await page.goto(
    "/consultation/?service=family-visas&type=in-person&palette=green",
  );
  await expect(page.locator("#service")).toHaveValue("family-visas");
  await expect(page.locator("#type")).toHaveValue("in-person");
  await expect(
    page.getByRole("navigation").getByRole("link", { name: "Our fees" }),
  ).toHaveAttribute("href", /palette=green/);
});
test("comparison device toggle resizes both visual previews accessibly", async ({
  page,
}) => {
  await page.goto("/design-comparison/");
  await expect(page.locator("iframe")).toHaveCount(2);
  await page.getByRole("button", { name: "Mobile", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Mobile", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("iframe").first()).toHaveAttribute("width", "375");
  await page.getByRole("button", { name: "Desktop", exact: true }).click();
  await expect(page.locator("iframe").last()).toHaveAttribute("width", "1366");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
