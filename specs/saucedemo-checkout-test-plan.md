# Sauce Demo Checkout Test Plan

## Objective
Validate the Sauce Demo e-commerce checkout flow from login through order confirmation, covering functional, validation, and navigation scenarios.

## Application
- URL: https://www.saucedemo.com
- Test credentials: standard_user / secret_sauce

## Scope
- Login and product selection
- Cart review and totals validation
- Checkout information form verification
- Checkout overview order summary validation
- Order completion and confirmation
- Cancel checkout navigation
- Cross-browser coverage: Chromium, Firefox, WebKit

## Out of Scope
- User registration
- Payment gateway processing beyond the static checkout flow
- Back-end order persistence beyond confirmation display

## Test Scenarios

### TC-001: Happy path checkout completes order
- Preconditions: User is logged in and has at least one item in cart.
- Steps:
  1. Login with valid credentials.
  2. Add item(s) to cart.
  3. Open cart and verify item details and total.
  4. Click Checkout.
  5. Fill First Name, Last Name, Zip Code.
  6. Click Continue.
  7. Verify checkout overview displays items, subtotal, tax, total, and payment/shipping labels.
  8. Click Finish.
  9. Verify order confirmation page displays success and Back Home button.
- Expected Result: Order completes successfully.
- Priority: High

### TC-002: Mandatory checkout fields validation
- Preconditions: User is logged in and on checkout information page.
- Steps:
  1. Login and add item to cart.
  2. Navigate to Checkout Information page.
  3. Leave First Name empty and click Continue.
  4. Verify required field error message appears.
  5. Repeat for Last Name and Zip Code.
- Expected Result: Form blocks progression and shows field-specific validation.
- Priority: High

### TC-003: Cart review includes correct product details
- Preconditions: User is logged in and has item(s) in cart.
- Steps:
  1. Login and add the first product to cart.
  2. Open the cart page.
  3. Verify product name, description, price, and quantity.
  4. Verify total price calculation exists.
- Expected Result: Cart content matches the selected product and pricing.
- Priority: Medium

### TC-004: Checkout cancel returns to cart
- Preconditions: User is on checkout information page.
- Steps:
  1. Login and add an item to cart.
  2. Click Checkout.
  3. Click Cancel.
  4. Verify return to cart page.
- Expected Result: Cancel returns to cart without completing checkout.
- Priority: Medium

### TC-005: Order overview displays totals and buttons
- Preconditions: User proceeded to checkout overview.
- Steps:
  1. Complete checkout information with valid data.
  2. Verify subtotal, tax, total, and item list.
  3. Confirm that Cancel and Finish buttons are visible.
- Expected Result: Overview shows the correct order summary and action buttons.
- Priority: Medium

## Test Data
- Username: standard_user
- Password: secret_sauce
- First Name: Jane
- Last Name: Doe
- Zip Code: 90210
- Products: Sauce Labs Backpack, Sauce Labs Bike Light

## Acceptance Coverage Matrix

| Acceptance Criteria | Test Cases |
| --- | --- |
| AC1 Cart Review | TC-001, TC-003 |
| AC2 Checkout Information | TC-001, TC-002, TC-004 |
| AC3 Order Overview | TC-001, TC-005 |
| AC4 Order Completion | TC-001 |
| AC5 Error Handling | TC-002 |

## Cross-Browser and Responsive Tests
- Execute all scenarios on Chromium, Firefox, and WebKit via Playwright.
- Validate checkout information and order summary page rendering in desktop browsers.
