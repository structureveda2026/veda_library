import { test, expect } from "@playwright/test";

const KEY_ROUTES = [
  { path: "/", isHome: true },
  { path: "/library/jyotisha" },
  { path: "/library/upanishad" },
  { path: "/library/veda/rigveda" },
  { path: "/mantras" },
  { path: "/articles" },
  { path: "/contact" },
  { path: "/search?q=rigveda" },
  { path: "/scholars" },
  { path: "/library/upanishad-darshana" },
];

test.describe("Responsive Layout & Breadcrumb Strip", () => {
  for (const route of KEY_ROUTES) {
    test(`renders ${route.path} cleanly without horizontal overflow`, async ({ page }) => {
      await page.goto(route.path, { waitUntil: "domcontentloaded" });

      const heading = page.locator("h1").first();
      await expect(heading).toBeVisible({ timeout: 15_000 });

      const metrics = await page.evaluate(() => ({
        innerWidth: window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        hasBreadcrumbInSlot: !!document.querySelector("#veda-breadcrumb-slot nav"),
      }));

      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);

      if (route.isHome) {
        expect(metrics.hasBreadcrumbInSlot).toBe(false);
      } else {
        expect(metrics.hasBreadcrumbInSlot).toBe(true);
      }
    });
  }

  test("homepage has zero horizontal overflow at 320px narrow mobile width", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    await expect(page.locator("#hero-section h1")).toBeVisible();
    const overflow = await page.evaluate(() => ({
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
  });

  test("Veda titles and Jyotisha descriptions fit narrow mobile cards", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "Mobile-only text layout check");
    await page.setViewportSize({ width: 320, height: 720 });

    await page.goto("/");
    const title = page.getByRole("heading", { name: "Atharvaveda", exact: true });
    await expect(title).toBeVisible();
    expect(await title.evaluate(async (heading) => {
      await document.fonts.ready;
      const card = heading.closest("a").getBoundingClientRect();
      const text = document.createRange();
      text.selectNodeContents(heading);
      return [...text.getClientRects()].every((rect) =>
        rect.left >= card.left && rect.right <= card.right,
      );
    })).toBe(true);

    await page.goto("/library/jyotisha/panchang");
    const topic = page.getByRole("navigation", { name: "Jyotisha topics" })
      .getByText("The twelve signs", { exact: true });
    await expect(topic).toBeVisible();
    await expect(topic).toHaveCSS("white-space", "normal");
    expect(await topic.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
  });

  test("mantras category cards do not overlap hero banner on mobile", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile", "Mobile-only layout check");
    await page.goto("/mantras", { waitUntil: "domcontentloaded" });

    const boxes = await page.evaluate(() => {
      const hero = document.querySelector("main section");
      const firstCardBtn = document.querySelector("main section + div button");
      return {
        heroBottom: hero ? hero.getBoundingClientRect().bottom : 0,
        cardTop: firstCardBtn ? firstCardBtn.getBoundingClientRect().top : 0,
      };
    });

    expect(boxes.cardTop).toBeGreaterThanOrEqual(boxes.heroBottom - 1);
  });
});
