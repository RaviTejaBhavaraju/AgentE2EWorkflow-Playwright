import { expect, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly itemSummaries;
  readonly subtotalLabel;
  readonly taxLabel;
  readonly totalLabel;
  readonly finishButton;
  readonly cancelButton;

  constructor(page: Page) {
    this.page = page;
    this.itemSummaries = page.locator('.cart_item');
    this.subtotalLabel = page.locator('.summary_subtotal_label');
    this.taxLabel = page.locator('.summary_tax_label');
    this.totalLabel = page.locator('.summary_total_label');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  async expectOnPage() {
    await expect(this.page).toHaveURL(/checkout-step-two.html$/);
  }

  async expectSummaryContains(itemName: string) {
    await expect(this.page.locator(`.inventory_item_name:has-text("${itemName}")`)).toBeVisible();
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async cancelToCart() {
    await this.cancelButton.click();
  }

  async expectPricingDisplayed() {
    await expect(this.subtotalLabel).toBeVisible();
    await expect(this.taxLabel).toBeVisible();
    await expect(this.totalLabel).toBeVisible();
  }
}
