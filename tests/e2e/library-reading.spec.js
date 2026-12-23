import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("veda_lang_pref", "en"));
});

test("home shortcuts open the named texts", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "Shortcuts are in the wide hero");
  test.setTimeout(90000);
  await page.setViewportSize({ width: 1366, height: 768 });
  for (const [name, title] of [
    ["Gayatri Mantra", /Gayatri/i],
    ["Mahamrityunjaya", /Mrityunjaya/i],
    ["Sri Suktam", /Sh?ri.*Sukt|श्री.*सूक्त/i],
    ["Rigveda", /Rigveda/i],
    ["Bhagavad Gita", /Bhagavad Gita/i],
    ["Upanishads", /Upanishad/i],
  ]) {
    await page.goto("/");
    await page.locator("#hero-section").getByRole("link", { name, exact: true }).click();
    await expect(page.locator("h1").first()).toContainText(title);
    await expect(page.getByText("This text is unavailable")).toHaveCount(0);
  }
});

test("legacy links resolve to the correct readers", async ({ page }) => {
  await page.goto("/texts/bhagavad-gita");
  await expect(page.locator("h1").first()).toContainText("Bhagavad Gita");
  await page.goto("/mantra/gayatri");
  await expect(page.locator("h1").first()).toContainText(/Gayatri/i);
});

test("mobile reader sections open without stacking inactive panels", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile", "Wide pages show all sections");
  await page.goto("/library/purana/shiva-purana");
  const structure = page.getByRole("tab", { name: "Structure" });
  await structure.click();
  await expect(structure).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#overview")).toHaveCount(0);
  await page.goto("/library/mantra-stotra/maha-mrityunjaya-mantra");
  const toggle = page.locator("#source > button.reading-toggle");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#text")).toBeVisible();
});
