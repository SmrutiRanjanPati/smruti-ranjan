import { test, expect } from "@playwright/test";
test("production bundle supports GitHub Pages subpaths, direct URLs, SPA navigation and recovery", async ({
  page,
  request,
}) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.route("https://portfolio.github.io/**", async (route) => {
    const url = new URL(route.request().url());
    const response = await request.get(
      "http://127.0.0.1:5184" + url.pathname + url.search,
    );
    await route.fulfill({ response });
  });
  await page.goto("https://portfolio.github.io/Smruti_Ranjan/work.html");
  await expect(page.locator(".selected-project-card")).toHaveCount(14);
  await page.evaluate(() => (window.__documentPreserved = true));
  await page.locator(".selected-project-card").first().click();
  await expect(
    page.locator('.hero-slide:not([aria-hidden="true"])'),
  ).toHaveCount(2);
  expect(await page.evaluate(() => window.__documentPreserved)).toBe(true);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /Smruti_Ranjan\/case-study.html/,
  );
  await page.reload();
  await expect(page.locator("#project-title")).toHaveText(
    "Customer Care Portal (CCP)",
  );
  await page.goto("https://portfolio.github.io/Smruti_Ranjan/skills.html");
  await expect(page).toHaveURL(/Smruti_Ranjan\/about.html#skills/);
  await expect(page.locator(".skill-marquee")).toBeVisible();
  await page.goto(
    "https://portfolio.github.io/Smruti_Ranjan/missing/deep/link",
  );
  await expect(page.locator(".space-card")).toBeVisible();
  await page.getByRole("link", { name: "Go back home" }).click();
  await expect(page.locator(".selected-project-card")).toHaveCount(4);
  await expect(page).toHaveURL(
    "https://portfolio.github.io/Smruti_Ranjan/index.html",
  );
  expect(errors).toEqual([]);
});
