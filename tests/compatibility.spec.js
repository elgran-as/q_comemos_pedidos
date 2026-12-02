import { expect, test } from "@playwright/test";

test("the account route loads in each browser", async ({ page }) => {
  await page.goto("/cuenta");

  await expect(page).toHaveURL(/\/cuenta$/);
  await expect(page.getByRole("heading", { name: "Mi cuenta" })).toBeVisible({
    timeout: 20_000,
  });
});

test("the home page fits a narrow mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");

  await expect(page.getByRole("link", { name: "Inicio", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver qué pinta" })).toBeVisible();
  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );

  expect(horizontalOverflow).toBe(false);
});
