import { test, expect } from "@playwright/test";
import { LoginPage } from '../Pages/LoginPage';
import { ProductPage} from '../pages/ProductPage';


let loginPage : LoginPage;
let productPage : ProductPage;
test.beforeEach(async ({page} ) => {
    loginPage = new LoginPage(page);
     productPage = new ProductPage(page);
    loginPage.goto();
});



test("TestAuto", async ({ page }) => {


await loginPage.login('standard_user','secret_sauce');

await productPage.verifyProductTitle("Products");


});
//Invalid credintials
test("Invalid credentials", async ({ page }) => {
  await loginPage.login("wrong_user", "wrong_password");
});

// Empty credentials
test("Empty credentials", async ({ page }) => {
    await loginPage.login("", "");
});

// Empty password with valid username
test("Empty password", async ({ page }) => {
    await loginPage.login("standard_user", "");
});

// Empty Username with valid PW
test("Empty username", async ({ page }) => {
    await loginPage.login("", "secret_sauce");
});

// Invalid username with valid password
test("Invalid username", async ({ page }) => {
    await loginPage.login("invalid_user", "secret_sauce");
});

// Valid username with Invalid password
test("Valid username", async ({ page }) => {
    await loginPage.login("standard_user", "invalid_pw");
});


test.afterEach(async ({page} ) => {
    await page.close(); 
});

