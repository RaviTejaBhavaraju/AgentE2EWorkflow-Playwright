import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage';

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

test.describe('Sauce Demo checkout workflow', () => {
  test('completes checkout end to end', async ({ page }) => {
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
    await checkoutOverview.finishOrder();

    await orderConfirmation.expectOnPage();
    await orderConfirmation.expectSuccessMessage();
  });

  test('shows validation errors when checkout information fields are missing', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutInfo = new CheckoutInformationPage(page);

    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.expectLoggedIn();

    await productsPage.addProductToCart(productName);
    await productsPage.openCart();
    await cartPage.clickCheckout();
    await checkoutInfo.expectOnPage();

    // Missing first name
    await checkoutInfo.fillInformation('', customer.lastName, customer.postalCode);
    await checkoutInfo.clickContinue();
    await checkoutInfo.expectError('Error: First Name is required');

    // Missing last name
    await checkoutInfo.fillInformation(customer.firstName, '', customer.postalCode);
    await checkoutInfo.clickContinue();
    await checkoutInfo.expectError('Error: Last Name is required');

    // Missing postal code
    await checkoutInfo.fillInformation(customer.firstName, customer.lastName, '');
    await checkoutInfo.clickContinue();
    await checkoutInfo.expectError('Error: Postal Code is required');
  });

  test('cancel on checkout information returns to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutInfo = new CheckoutInformationPage(page);

    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await loginPage.expectLoggedIn();

    await productsPage.addProductToCart(productName);
    await productsPage.openCart();
    await cartPage.clickCheckout();
    await checkoutInfo.expectOnPage();
    await checkoutInfo.clickCancel();
    await cartPage.expectOnCartPage();
  });
});
