import { expect, Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productTitles;
  readonly cartBadge;
  readonly cartLink;

  constructor(page: Page) {
    this.page = page;
    this.productTitles = page.locator('.inventory_item_name');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async addProductToCart(productName: string) {
    const button = this.page.locator(`.inventory_item:has-text("${productName}") button`);
    await button.click();
  }

  async addFirstProductToCart() {
    await this.page.locator('.inventory_item button').first().click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async expectProductVisible(productName: string) {
    await expect(this.page.locator(`.inventory_item_name:has-text("${productName}")`)).toBeVisible();
  }

  async expectCartCount(count: number) {
    await expect(this.cartBadge).toHaveText(String(count));
  }
}
