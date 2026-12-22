import { test, expect } from "@playwright/test";

test("quick search arrow keys focus real result links", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("veda_lang_pref", "en"));
  await page.goto("/");
  await page.locator('header button[aria-label*="Search" i]').first().click();
  const dialog = page.getByRole("dialog");
  const input = dialog.getByLabel("Search query");
  await dialog.getByRole("button", { name: "Granthas & Archives" }).click();
  await input.fill("upanishad");
  const firstResult = dialog.locator("a[data-search-result]").first();
  await expect(firstResult).toBeVisible();
  await input.press("ArrowDown");
  await expect(firstResult).toBeFocused();
  await firstResult.press("ArrowUp");
  await expect(input).toBeFocused();
  await input.press("ArrowDown");
  const destination = await firstResult.getAttribute("href");
  await firstResult.press("Enter");
  await expect(page).toHaveURL(new URL(destination, page.url()).href);
  await expect(dialog).toBeHidden();
});

test("contact labels, validation, skip link and mobile disclosure expose their state", async ({ page }, testInfo) => {
  await page.addInitScript(() => localStorage.setItem("veda_lang_pref", "en"));
  await page.goto("/contact");
  const main = page.getByRole("main");
  await expect(main).toHaveCount(1);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(main).toBeFocused();

  const name = main.getByLabel("Your Full Name");
  await expect(main.getByLabel("Email Address")).toBeVisible();
  await expect(main.getByLabel("Inquiry Category")).toBeVisible();
  await expect(main.getByLabel("Subject")).toBeVisible();
  await expect(main.getByLabel("Message / Text Details")).toBeVisible();
  await main.getByRole("button", { name: "Prepare email draft" }).click();
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toHaveAccessibleDescription("Please enter your name.");

  if (testInfo.project.name === "mobile") {
    await expect(name).toHaveCSS("font-size", "16px");
    const menu = page.getByRole("button", { name: "Toggle menu" });
    const drawer = page.locator("#veda-mobile-menu");
    await page.evaluate(() => scrollTo(0, 0));
    await expect(menu).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toHaveAttribute("aria-controls", "veda-mobile-menu");
    await menu.click();
    await expect(menu).toHaveAttribute("aria-expanded", "true");
    await expect(drawer).toBeVisible();
    await menu.click();
    await expect(drawer).toBeHidden();
  }
  await page.goto("/library/purana/shrimad-bhagavata/skandha-11/1");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("main")).toHaveCount(1);
});

test("an unavailable Veda deep link explains recovery in English and Hindi", async ({ page }) => {
  await page.addInitScript(() => {
    if (!localStorage.getItem("veda_lang_pref")) localStorage.setItem("veda_lang_pref", "en");
  });
  await page.route("**/nodes/audit-missing-text", (route) =>
    route.fulfill({ json: { success: false } }),
  );
  const path = "/library/veda/rigveda/audit-missing-text";
  await page.goto(path);
  await expect(page.getByRole("heading", { name: "This text is unavailable" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Browse this Veda" }))
    .toHaveAttribute("href", "/library/veda/rigveda");

  await page.evaluate(() => localStorage.setItem("veda_lang_pref", "hi"));
  await page.reload();
  await expect(page.getByRole("heading", { name: "यह पाठ उपलब्ध नहीं है" })).toBeVisible();
  await expect(page.getByRole("link", { name: "वेद की पाठ सूची देखें" }))
    .toHaveAttribute("href", "/library/veda/rigveda");
});

test.describe("Search, Buttons, Filters & Core Flows", () => {
  test("quick search modal opens, locks scroll, filters, navigates, and restores scroll", async ({ page }, testInfo) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const navSearchBtn = page.locator('header button[aria-label*="Search" i], header button[aria-label*="खोज" i]').first();
    await expect(navSearchBtn).toBeVisible();
    await navSearchBtn.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    const modalState = await page.evaluate(() => {
      const dlg = document.querySelector('[role="dialog"]');
      const kbd = [...(dlg?.querySelectorAll("span") || [])].find((s) => s.textContent?.includes("Ctrl+K"));
      return {
        bodyOverflow: document.body.style.overflow,
        kbdDisplay: kbd ? getComputedStyle(kbd).display : null,
        dialogHeight: dlg ? Math.round(dlg.getBoundingClientRect().height) : 0,
        viewportHeight: window.innerHeight,
      };
    });

    expect(modalState.bodyOverflow).toBe("hidden");
    if (testInfo.project.name === "mobile") {
      expect(modalState.kbdDisplay).toBe("none");
      expect(modalState.dialogHeight).toBe(modalState.viewportHeight);
    }

    const searchInput = dialog.locator("input");
    await searchInput.fill("rigveda");
    await searchInput.press("Enter");

    await expect(page).toHaveURL(/\/search\?q=rigveda/);
    await expect(page.locator("body")).toHaveJSProperty("style.overflow", "");
  });

  test("homepage hero search matches viewport rules on mobile vs desktop", async ({ page }, testInfo) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const heroForm = page.locator("#hero-section form");
    if (testInfo.project.name === "mobile") {
      await expect(heroForm).toBeHidden();
    } else {
      await expect(heroForm).toBeVisible();
      await heroForm.locator("input").fill("gayatri");
      await heroForm.locator('button[type="submit"]').click();
      await expect(page).toHaveURL(/\/search\?q=gayatri/);
    }
  });

  test("Upanishads has single visible search bar on mobile and filters work", async ({ page }, testInfo) => {
    await page.goto("/library/upanishad", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1").first()).toBeVisible();

    const visibleInputs = await page.evaluate(() => {
      return [...document.querySelectorAll('input[type="search"]')].filter(
        (el) => el.getClientRects().length > 0
      ).length;
    });

    if (testInfo.project.name === "mobile") {
      expect(visibleInputs).toBe(1);
    } else {
      expect(visibleInputs).toBeGreaterThanOrEqual(1);
    }

    const visibleInput = page.locator('input[type="search"]:visible').first();
    await visibleInput.fill("Kena");
    await expect(page.locator("text=Kena Upanishad").first()).toBeVisible();

    const rigvedaTab = page.getByRole("tab", { name: /Rigveda|ऋग्वेद/i });
    await visibleInput.fill("");
    await rigvedaTab.click();
    await expect(page).toHaveURL(/veda=rigveda/);
  });

  test("Jyotisha search bar finds topics and navigates", async ({ page }) => {
    await page.goto("/library/jyotisha", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1").first()).toBeVisible();

    const searchInput = page.locator('input[type="search"]:visible').first();
    await searchInput.fill("Shani");
    const shaniLink = page.locator('a:has-text("Shani"):visible, a:has-text("शनि"):visible').first();
    await expect(shaniLink).toBeVisible();
  });

  test("Articles search submits and filters results", async ({ page }) => {
    await page.goto("/articles", { waitUntil: "domcontentloaded" });

    const searchInput = page.locator('input[type="search"]:visible').first();
    await searchInput.fill("Rudrabhishek");
    await searchInput.press("Enter");
    await expect(page).toHaveURL(/q=Rudrabhishek|search=Rudrabhishek/i);
  });

  test("unknown library category shows 404 recovery page", async ({ page }) => {
    await page.goto("/library/non-existent-category-xyz", { waitUntil: "domcontentloaded" });
    await expect(page.locator("h1")).toContainText(/404|not found|नहीं मिला/i);
  });
});
