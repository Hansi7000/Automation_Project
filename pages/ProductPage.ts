import { Page, Locator, expect } from '@playwright/test';
export class ProductPage {
  readonly page :Page;
  readonly productTitle : Locator;
  readonly cartBadge: Locator;
  readonly clickCartButton: Locator;
readonly clickContinue: Locator;


  constructor(page: Page) {
    this.page = page ;
    this.productTitle =  page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.clickCartButton = page.locator('[data-test="shopping-cart-link"]');
    this.clickContinue = page.locator('[data-test="continue-shopping"]');
  }


async verifyProductTitle(expectTitle : string) {
  
       expect(this.productTitle).toHaveText(expectTitle);
     
}
//Cart badge count
async verifyCartBadgeCount(expectedCount: string) {
    await expect(this.cartBadge).toContainText(expectedCount);
  }

  async addProductToCart(productName: string) {
    // Find the product card that has this exact name, then click its button
    const productCard = this.page
    .locator(".inventory_item")
    .filter({ has: this.page.getByText(productName, { exact: true }),});

    await productCard.getByRole("button", { name: "Add to cart" }).click();
  }
//Click Cart Button
  async clickCart(){
    await this.clickCartButton.click();
  }

  //Click Continue Button
  async clickContinueButton(){
    await this.clickContinue.click();
  }
}