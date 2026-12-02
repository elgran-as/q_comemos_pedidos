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

test("guests can fill the cart but must sign in to confirm", async ({ page }) => {
  await page.goto("/productos");

  const addButton = page.getByRole("button", {
    name: /Agregar .* al pedido/,
  }).first();
  await expect(addButton).toBeVisible({ timeout: 20_000 });
  await addButton.click();

  const cartLink = page.getByRole("link", {
    name: "Ver carrito, 1 productos",
  });
  await expect(cartLink).toBeVisible();
  await cartLink.click();

  await page.getByRole("button", { name: /Continuar con el pedido/ }).click();
  const signInLink = page.getByRole("link", { name: "iniciá sesión" });
  await expect(signInLink).toBeVisible();
  await signInLink.click();

  await expect(page).toHaveURL(/\/cuenta$/);
  await expect(page.getByLabel("Email")).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("link", { name: "Ver carrito, 0 productos" }),
  ).toBeVisible();
});
