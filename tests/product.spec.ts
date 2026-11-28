import { test, expect } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutInformationPage } from "../pages/CheckoutInformationPage";
import { getUser, getProducts, getCustomer } from "../test-data";


let loginPage: LoginPage;
let productPage: ProductPage;
let cartPage: CartPage;
let checkoutInformationPage: CheckoutInformationPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  productPage = new ProductPage(page);
  cartPage = new CartPage(page);
  checkoutInformationPage = new CheckoutInformationPage(page);
  loginPage.goto();
  const user = getUser("standard");
  await loginPage.login(user.username, user.password);
});

//Verify title
test("TestAuto", async ({ page }) => {
  await productPage.verifyProductTitle("Products");
});

// add products to cart
test("Successfully adds a product to the cart", async ({ page }) => {

  const items = getProducts("onesie", "fleeceJacket","redTShirt");
  await productPage.addProductToCart(items[0]);
  await productPage.addProductToCart(items[1]);
  await productPage.addProductToCart(items[2]);
  await productPage.addProductToCart("Sauce Labs Bike Light");
  await productPage.verifyCartBadgeCount("4");
  await productPage.clickCart();
  await productPage.clickContinueButton();
  await productPage.addProductToCart("Sauce Labs Bolt T-Shirt");
  await productPage.verifyCartBadgeCount("5");
});


test("Successfully calculate products", async ({ page }) => {
  await productPage.addProductToCart("Sauce Labs Backpack");
  await productPage.addProductToCart("Sauce Labs Bike Light");
  await productPage.verifyCartBadgeCount("2");
  await productPage.clickCart();
  await cartPage.clickCheckout();
  await checkoutInformationPage.enterCheckoutInformation("Hansi","Perera","10400");
  


});



test.afterEach(async ({ page }) => {
  await page.close();
});
