import { expect, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems;
  readonly checkoutButton;
  readonly continueShoppingButton;
  readonly cartTotal;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.cartTotal = page.locator('.summary_subtotal_label');
  }

  async expectOnCartPage() {
    await expect(this.page).toHaveURL(/cart.html$/);
  }

  async verifyItemInCart(itemName: string) {
    await expect(this.page.locator(`.inventory_item_name:has-text("${itemName}")`)).toBeVisible();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }

  async cancelToProducts() {
    await this.continueShoppingButton.click();
  }
}
