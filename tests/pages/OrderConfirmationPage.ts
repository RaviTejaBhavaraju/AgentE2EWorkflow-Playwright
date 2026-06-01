import { expect, Page } from '@playwright/test';

export class OrderConfirmationPage {
  readonly page: Page;
  readonly successHeader;
  readonly backHomeButton;

  constructor(page: Page) {
    this.page = page;
    this.successHeader = page.locator('.complete-header');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async expectOnPage() {
    await expect(this.page).toHaveURL(/checkout-complete.html$/);
  }

  async expectSuccessMessage() {
    await expect(this.successHeader).toHaveText('Thank you for your order!');
  }

  async clickBackHome() {
    await this.backHomeButton.click();
  }
}
