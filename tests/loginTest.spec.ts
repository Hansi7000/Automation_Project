import { test, expect } from "@playwright/test";
test.beforeEach(async ({page} ) => {
    await page.goto("./"); 
});


test("login with valid credentials", async ({ page }) => {
  
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByLabel("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
});

test("login with invalid credentials", async ({ page }) => {
  
  await page.getByPlaceholder("Username").fill("test");
  await page.getByLabel("Password").fill("System@123");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.locator('[data-test="error"]')).toHaveText(
    "Epic sadface: Username and password do not match any user in this service",
  );
});

test("TestAuto", async ({ page }) => {


  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="title"]')).toContainText("Products");
  await expect(page.locator('[data-test="shopping-cart-link"]')).toBeVisible();
  //await page.getByRole('button', { name: 'Open Menu' }).click();
  //await page.locator('[data-test="logout-sidebar-link"]').click();
});

test("TestInvalid", async ({ page }) => {


  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').fill("System");
  await page.locator('[data-test="login-button"]').click();

  await expect(page.locator('[data-test="error"]')).toContainText(
    "Epic sadface: Username and password do not match any user in this service",
  );
});

test("Add to cart", async ({ page }) => {


  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await expect(page.locator('[data-test="shopping-cart-link"]')).toHaveText(
    "2",
  );
});


test.afterEach(async ({page} ) => {
    await page.close(); 
});
