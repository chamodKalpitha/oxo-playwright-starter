import { test, expect } from "@playwright/test";

/**
 * Day 1 · Block 14:45 · Mini-project (pairs).
 * login -> search -> add 2 items -> cart total assertion -> checkout up to payment.
 * Use customer2@practicesoftwaretesting.com / welcome01.
 * Stop at the payment step - never place real orders on the shared demo site.
 */
test.describe("E2E: login, add two products, check total, reach payment", () => {
  const EMAIL = "customer2@practicesoftwaretesting.com";
  const PASSWORD = "welcome01";

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  // 1. Login at /auth/login and assert you land on "My account"
  test("Check Login functionality", async ({ page }) => {
    await page.locator('[data-test="nav-sign-in"]').click();
    await page.locator('[data-test="email"]').click();
    await page.locator('[data-test="email"]').fill(EMAIL);
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill(PASSWORD);
    await page.locator('[data-test="login-submit"]').click();
    await expect(
      page.getByRole("heading", { name: "My account" }),
    ).toBeVisible();
  });

  // Steps 2-5 build on each other (cart state + checkout need a logged-in user),
  // so they run as one test with a comment per step instead of four dependent tests.
  test("Add two products, check cart total, reach payment step", async ({
    page,
  }) => {
    // Searches for a product, opens the card whose name matches EXACTLY
    // (not just "starts with"), adds it to the cart and returns its price.
    const addProductToCart = async (name: string): Promise<number> => {
      await page.goto("/");
      await page.getByTestId("search-query").fill(name);
      await page.getByTestId("search-submit").click();
      await expect(page.getByTestId("search_completed")).toBeVisible();

      await page
        .getByTestId("product-name")
        .getByText(name, { exact: true })
        .click();
      await expect(page.getByTestId("product-name")).toHaveText(name);

      const price = Number(await page.getByTestId("unit-price").innerText());
      await page.getByTestId("add-to-cart").click();
      await expect(
        page.getByText("Product added to shopping cart."),
      ).toBeVisible();
      return price;
    };

    // 1. Login (needed so checkout skips the guest sign-in step)
    await page.goto("/auth/login");
    await page.getByTestId("email").fill(EMAIL);
    await page.getByTestId("password").fill(PASSWORD);
    await page.getByTestId("login-submit").click();
    await expect(
      page.getByRole("heading", { name: "My account" }),
    ).toBeVisible();

    // 2. Search and add "Combination Pliers"
    const pliersPrice = await addProductToCart("Combination Pliers");

    // 3. Search and add "Claw Hammer" (careful - several products start with that name!)
    const hammerPrice = await addProductToCart("Claw Hammer");

    // 4. Open the cart and assert cart-total = sum of the two prices
    await page.getByTestId("nav-cart").click();
    await expect(page.getByTestId("product-title")).toHaveText([
      "Combination Pliers",
      "Claw Hammer",
    ]);
    const expectedTotal = (pliersPrice + hammerPrice).toFixed(2);
    await expect(page.getByTestId("cart-total")).toHaveText(
      `$${expectedTotal}`,
    );

    // 5. Proceed through checkout until the payment-method select is visible
    await page.getByTestId("proceed-1").click(); // cart -> sign in (already logged in)
    await page.getByTestId("proceed-2").click(); // sign in -> billing address
    // Billing address is pre-filled for this account except for these fields
    await page.getByTestId("state").fill("Hesse");
    await page.getByTestId("country").selectOption({ label: "Germany" });
    await page.getByTestId("postal_code").fill("60311");
    await page.getByLabel("House number").fill("42");
    await page.getByTestId("proceed-3").click(); // billing address -> payment
    await expect(page.getByTestId("payment-method")).toBeVisible();
    // Stop here - never place real orders on the shared demo site.
  });
});
