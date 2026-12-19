import { test, expect } from "@playwright/test";
test("all pages render without overflow, missing assets or runtime errors", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log("BROWSER ERROR:", e.stack);
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.log("CONSOLE:", m.text());
  });
  for (const route of [
    "/",
    "/work.html",
    "/about.html",
    "/career.html",
    "/contact.html",
    "/design-lab.html",
    "/case-study.html?id=customer-care-portal",
    "/404.html",
  ]) {
    console.log("Checking", route);
    await page.goto(route);
    await expect(page.locator("main")).toBeVisible();
    await expect(page.locator("h1")).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      )
      .toBe(true);
    expect(await page.locator('i[class*="fa-"]').count()).toBe(0);
    const broken = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((i) => i.complete && i.naturalWidth === 0)
          .map((i) => i.src),
      );
    expect(broken).toEqual([]);
    if (route === "/")
      await page.screenshot({
        path: `test-results/home-${test.info().project.name}.png`,
      });
  }
  expect(errors).toEqual([]);
});
test("internal navigation preserves the document and project filters work", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await expect(page.locator(".selected-project-card")).toHaveCount(4);
  await page.evaluate(() => (window.__sameDocument = "react-test"));
  await page
    .locator(
      isMobile
        ? '.tab-pill a[href="/work.html"]'
        : '.nav-links a[href="/work.html"]',
    )
    .click();
  await expect(page).toHaveURL(/work.html/);
  expect(await page.evaluate(() => window.__sameDocument)).toBe("react-test");
  await expect(page.locator(".selected-project-card")).toHaveCount(14);
  await page.getByRole("button", { name: "Enterprise", exact: true }).click();
  await expect(page.locator(".selected-project-card")).toHaveCount(1);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".selected-project-card")).toHaveCount(14);
  await page.locator(".selected-project-card").first().click();
  await expect(page.locator("#project-title")).toHaveText(
    "Customer Care Portal (CCP)",
  );
  expect(await page.evaluate(() => window.__sameDocument)).toBe("react-test");
  await page.goBack();
  await expect(page.locator(".selected-project-card")).toHaveCount(14);
});
test("slideshow supports manual switching and hover pause", async ({
  page,
  isMobile,
}) => {
  await page.goto("/case-study.html?id=customer-care-portal");
  await expect(page.locator(".hero-slide-status")).toHaveText("1 / 2");
  await page.getByRole("button", { name: "Next design screen" }).click();
  await expect(page.locator(".hero-slide-status")).toHaveText("2 / 2");
  if (!isMobile) {
    await page.locator(".project-hero-art").hover();
    await page.waitForTimeout(5300);
    await expect(page.locator(".hero-slide-status")).toHaveText("2 / 2");
  }
});
test("theme, search, skills and creative filters", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  if (!isMobile) {
    await page
      .getByRole("button", { name: "Toggle dark / light mode" })
      .click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  }
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.locator(".palette-input").fill("Contact");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/contact.html/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("/about.html");
  await expect(page.locator(".cert-card")).toHaveCount(3);
  await expect(page.locator(".edu-card")).toHaveCount(2);
  const track = page.locator(".skill-marquee-track");
  await page.locator(".skill-marquee").scrollIntoViewIfNeeded();
  const before = await track.getAttribute("style");
  await page.waitForTimeout(200);
  expect(await track.getAttribute("style")).not.toBe(before);
  await page.goto("/design-lab.html");
  await page.getByRole("button", { name: "Formula 1", exact: true }).click();
  await expect(page.locator('[data-collection="cinema"]')).toBeHidden();
  await expect(page.locator('[data-collection="racing"]')).toBeVisible();
});
test("mobile More is separate and drag changes tabs", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile);
  await page.goto("/");
  await page.locator(".tab-more").click();
  await expect(page.locator("#moreSheet")).toHaveClass(/show/);
  await page.locator('#moreSheet a[href="/about.html"]').click();
  await expect(page).toHaveURL(/about.html/);
  await page.goto("/");
  const home = await page.locator(".tab-pill a").nth(0).boundingBox(),
    work = await page.locator(".tab-pill a").nth(1).boundingBox();
  await page.mouse.move(home.x + home.width / 2, home.y + home.height / 2);
  await page.mouse.down();
  await page.mouse.move(work.x + work.width / 2, work.y + work.height / 2, {
    steps: 8,
  });
  await page.mouse.up();
  await expect(page).toHaveURL(/work.html/);
});
test("reduced motion keeps content visible and static skills", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  const track = page.locator(".skill-marquee-track"),
    before = await track.getAttribute("style");
  await page.waitForTimeout(200);
  expect(await track.getAttribute("style")).toBe(before);
  await page.goto("/case-study.html?id=customer-care-portal");
  await expect(page.locator(".hero-slide-status")).toHaveText("1 / 2");
});

test("portfolio remains usable if the animation download fails", async ({
  page,
  isMobile,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/*gsap*.js*", (route) => route.abort());
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator(".selected-project-card")).toHaveCount(4);
  await page
    .locator(
      isMobile
        ? '.tab-pill a[href="/work.html"]'
        : '.nav-links a[href="/work.html"]',
    )
    .click();
  await expect(page).toHaveURL(/work.html/);
  await expect(page.locator(".selected-project-card")).toHaveCount(14);
  expect(errors).toEqual([]);
});

test("hero slideshow loops automatically and resumes after hover", async ({
  page,
  isMobile,
}) => {
  await page.clock.install();
  await page.goto("/case-study.html?id=customer-care-portal");
  await expect(page.locator(".hero-slide-status")).toHaveText("1 / 2");
  await page.clock.runFor(400);
  await page.clock.fastForward(5100);
  await expect(page.locator(".hero-slide-status")).toHaveText("2 / 2");
  await page.clock.runFor(400);
  await page.clock.fastForward(5100);
  await expect(page.locator(".hero-slide-status")).toHaveText("1 / 2");
  await page.clock.runFor(400);
  await page.clock.fastForward(5100);
  await expect(page.locator(".hero-slide-status")).toHaveText("2 / 2");
  if (!isMobile) {
    await page.locator(".project-hero-art").hover();
    await page.clock.fastForward(11000);
    await expect(page.locator(".hero-slide-status")).toHaveText("2 / 2");
    await page.mouse.move(1, 1);
    await page.clock.runFor(400);
    await page.clock.fastForward(5100);
    await expect(page.locator(".hero-slide-status")).toHaveText("1 / 2");
  }
});
