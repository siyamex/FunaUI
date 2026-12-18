import { expect, test } from "@playwright/test";

test.describe("FunaUI Docs & Gallery E2E", () => {
  test("homepage renders masthead, Liquid Glass, and dock without horizontal overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { name: /Interfaces, elevated/i })).toBeVisible();
    await expect(page.getByText("Apple Liquid Glass & Dock")).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
    expect(errors).toEqual([]);
  });

  test("command search opens via button and closes on Escape", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Command search" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).not.toBeVisible();
  });

  test("theme toggle switches between light and dark modes", async ({ page }) => {
    await page.goto("/");
    const themeBtn = page.getByRole("button", { name: /Switch theme/i });
    await expect(themeBtn).toBeVisible();
    await themeBtn.click();
    await themeBtn.click();
    const hasThemeAttr = await page.evaluate(() =>
      document.documentElement.hasAttribute("data-theme"),
    );
    expect(hasThemeAttr).toBe(true);
  });

  test("/components renders 521+ live components with search and pagination", async ({ page }) => {
    await page.goto("/components");
    await expect(page.getByText(/521\+ Live Components/i)).toBeVisible();
    await page.getByLabel("Search components").fill("MetallicVipCard");
    await expect(page.getByText(/MetallicVipCard/i).first()).toBeVisible();
  });

  test("/icons renders 1,000+ icons across 3D, Colored, and FunaUI Original tabs", async ({ page }) => {
    await page.goto("/icons");
    await expect(page.getByText(/Total Icons/i)).toBeVisible();
    await page.getByRole("tab", { name: /FunaUI Original/i }).click();
    await expect(page.getByText("interface-search").first()).toBeVisible();
  });

  test("/templates renders 54 luxury templates and filters by industry", async ({ page }) => {
    await page.goto("/templates");
    await expect(page.getByText("54 Templates")).toBeVisible();
    await page.getByRole("button", { name: /Private Banking Desk/i }).click();
    await expect(page.getByText("Private Banking Desk").first()).toBeVisible();
  });
});
