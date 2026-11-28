import { Page, expect } from "@playwright/test";

export class OverviewPage {
  constructor(private page: Page) {}

  async verifyTotal() {
    const asCents = (text: string) =>
      Math.round(Number(text.replace(/[^0-9.]/g, "")) * 100);

    const prices = await this.page.locator(".inventory_item_price").allInnerTexts();
    const expectedSubtotal = prices.reduce((sum, price) => sum + asCents(price), 0);
    const displayedSubtotal = asCents(
      await this.page.locator('[data-test="subtotal-label"]').innerText()
    );
    const tax = asCents(await this.page.locator('[data-test="tax-label"]').innerText());
    const displayedTotal = asCents(
      await this.page.locator('[data-test="total-label"]').innerText()
    );

    expect(displayedSubtotal).toBe(expectedSubtotal);
    expect(displayedTotal).toBe(expectedSubtotal + tax);

    return (displayedTotal / 100).toFixed(2);
  }

  async finishCheckout() {
    await this.page.locator('[data-test="finish"]').click();
  }
}
