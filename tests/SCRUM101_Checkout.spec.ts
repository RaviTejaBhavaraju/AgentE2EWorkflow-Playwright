import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { ProductsPage } from './pages/ProductsPage';
import { CartPage } from './pages/CartPage';
import { CheckoutInformationPage } from './pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from './pages/CheckoutOverviewPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';

const credentials = {
  username: 'standard_user',
  password: 'secret_sauce',
};

const customer = {
  firstName: 'Jane',
  lastName: 'Doe',
  postalCode: '90210',
};

const productName = 'Sauce Labs Backpack';

const responsiveViewports = [
  { name: 'iPhone 14', width: 390, height: 844 },
  { name: 'Pixel 5', width: 393, height: 851 },
  { name: 'iPad', width: 768, height: 1024 },
];

test.describe('Sauce Demo checkout workflow extended', () => {
  test('verifies navigation and checkout overview details', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutInfo = new CheckoutInformationPage(page);
    const checkoutOverview = new CheckoutOverviewPage(page);
    const orderConfirmation = new OrderConfirmationPage(page);

    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.expectLoggedIn();

    await productsPage.addProductToCart(productName);
    await productsPage.expectCartCount(1);
    await productsPage.openCart();

    await cartPage.expectOnCartPage();
    await cartPage.verifyItemInCart(productName);
    await cartPage.clickCheckout();

    await checkoutInfo.expectOnPage();
    await checkoutInfo.fillInformation(customer.firstName, customer.lastName, customer.postalCode);
    await checkoutInfo.clickContinue();

    await checkoutOverview.expectOnPage();
    await checkoutOverview.expectSummaryContains(productName);
    await checkoutOverview.expectPricingDisplayed();

    await page.goBack();
    await checkoutInfo.expectOnPage();
    await page.goForward();
    await checkoutOverview.expectOnPage();

    await page.screenshot({ path: 'screenshots/checkout-overview.png', fullPage: true });

    await checkoutOverview.finishOrder();
    await orderConfirmation.expectOnPage();
    await orderConfirmation.expectSuccessMessage();
    await page.screenshot({ path: 'screenshots/order-confirmation.png', fullPage: true });
  });

  test('validates responsive login and checkout flow across mobile viewports', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    for (const viewport of responsiveViewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await loginPage.goto();
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(page.locator('.login_logo')).toBeVisible();

      await loginPage.login(credentials.username, credentials.password);
      await loginPage.expectLoggedIn();
      await productsPage.expectProductVisible(productName);
      await page.screenshot({ path: `screenshots/responsive-${viewport.name.replace(/\s+/g, '-')}.png`, fullPage: true });

      await page.goto('/');
    }
  });
});
