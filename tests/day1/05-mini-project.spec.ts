import { test, expect } from "@playwright/test";

/**
 * Day 1 · Block 14:45 · Mini-project (pairs).
 * login -> search -> add 2 items -> cart total assertion -> checkout up to payment.
 * Use customer2@practicesoftwaretesting.com / welcome01.
 * Stop at the payment step - never place real orders on the shared demo site.
 */
test.fixme("E2E: login, add two products, check total, reach payment", async ({
  page,
}) => {
  // Hi there! This is a mini-project for you to complete. The steps are outlined below. You can use the existing tests in this repo as examples of how to implement each step.
  // 1. Login at /auth/login and assert you land on "My account"
  // 2. Search and add "Combination Pliers"
  // 3. Search and add "Claw Hammer" (careful - several products start with that name!)
  // 4. Open the cart and assert cart-total = sum of the two prices
  // 5. Proceed through checkout until the payment-method select is visible
});
