import { test, expect } from "@playwright/test";
test("desktop responsive drag can start from the pill padding", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile);
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await page.setViewportSize({ width: 600, height: 900 });
  await expect(page.locator(".tab-pill")).toBeVisible();
  expect(await page.evaluate(() => matchMedia("(pointer:fine)").matches)).toBe(
    true,
  );
  const rail = await page.locator(".tab-pill").boundingBox(),
    work = await page.locator(".tab-pill a").nth(1).boundingBox();
  await page.mouse.move(rail.x + 2, rail.y + rail.height / 2);
  await page.mouse.down();
  await page.mouse.move(work.x + work.width / 2, work.y + work.height / 2, {
    steps: 8,
  });
  await expect(page.locator(".tabbar")).toHaveClass(/is-scrubbing/);
  await page.mouse.up();
  await expect(page).toHaveURL(/work.html/);
});

test("desktop responsive drag keeps tracking a fast move outside the bar", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile);
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await page.setViewportSize({ width: 820, height: 900 });
  const home = await page.locator(".tab-pill a").nth(0).boundingBox(),
    career = await page.locator(".tab-pill a").nth(2).boundingBox();
  await page.mouse.move(home.x + home.width / 2, home.y + home.height / 2);
  await page.mouse.down();
  await page.mouse.move(career.x + career.width / 2, career.y - 35);
  await expect(page.locator(".tabbar")).toHaveClass(/is-scrubbing/);
  await page.mouse.up();
  await expect(page).toHaveURL(/career.html/);
});
test("responsive taps, vertical mouse gestures and keyboard links still work", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile);
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  const home = await page.locator(".tab-pill a").first().boundingBox();
  await page.mouse.move(home.x + home.width / 2, home.y + home.height / 2);
  await page.mouse.down();
  await page.mouse.move(home.x + home.width / 2, home.y - 65);
  await page.mouse.up();
  await expect(page).toHaveURL(/\/$/);
  await page.locator(".tab-pill a").nth(1).click();
  await expect(page).toHaveURL(/work.html/);
  await page.locator(".tab-pill a").nth(2).focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/career.html/);
  await page.locator(".tab-more").click();
  await expect(page.locator("#moreSheet")).toHaveClass(/show/);
});
test("real Chromium touch dragging, cancellation and vertical scrolling", async ({
  page,
  isMobile,
  browserName,
}) => {
  test.skip(!isMobile || browserName !== "chromium");
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  const client = await page.context().newCDPSession(page);
  async function touch(type, point) {
    await client.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: point ? [{ ...point, id: 1 }] : [],
    });
  }
  let home = await page.locator(".tab-pill a").first().boundingBox(),
    work = await page.locator(".tab-pill a").nth(1).boundingBox();
  await touch("touchStart", {
    x: home.x + home.width / 2,
    y: home.y + home.height / 2,
  });
  await touch("touchMove", {
    x: work.x + work.width / 2,
    y: work.y + work.height / 2,
  });
  await expect(page.locator(".tabbar")).toHaveClass(/is-scrubbing/);
  await touch("touchEnd");
  await expect(page).toHaveURL(/work.html/);
  await page.goto("/");
  await expect(page.locator("h1")).toBeVisible();
  home = await page.locator(".tab-pill a").first().boundingBox();
  work = await page.locator(".tab-pill a").nth(1).boundingBox();
  await touch("touchStart", {
    x: home.x + home.width / 2,
    y: home.y + home.height / 2,
  });
  await touch("touchMove", {
    x: work.x + work.width / 2,
    y: work.y + work.height / 2,
  });
  await touch("touchCancel");
  await expect(page.locator(".tabbar")).not.toHaveClass(/is-scrubbing/);
  await expect(page).toHaveURL(/\/$/);
  await touch("touchStart", {
    x: home.x + home.width / 2,
    y: home.y + home.height / 2,
  });
  await touch("touchMove", { x: home.x + home.width / 2, y: home.y - 150 });
  await touch("touchEnd");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(20);
  await expect(page).toHaveURL(/\/$/);
});
