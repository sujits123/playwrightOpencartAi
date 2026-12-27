/**
 * Test Case: OpenCart end-to-end shopping journey
 *
 * Tags: @master @sanity @regression @end-to-end @web
 *
 * Steps:
 * 1) Register a unique customer
 * 2) Log out and log in with the new credentials
 * 3) Search for and open MacBook
 * 4) Add one MacBook to the cart
 * 5) Validate the cart product, quantity, price, and total
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";
import { Helper } from "../../utils/helper";
import { CartPage } from "../../pages/CartPage";

test.setTimeout(300_000);

test("OpenCart complete customer shopping journey @master @sanity @regression @end-to-end @web", async ({
  page,
  homePage,
}) => {
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));

  const firstName = RandomDataUtil.getFirstName();
  const lastName = RandomDataUtil.getLastName();
  const email = `naveen${Date.now()}@example.com`;
  const password = RandomDataUtil.getPassword(12);
  const telephone = "9876543210";
  const { productName, productQuantity, totalPrice } = Helper.getProductDetails();
  let cartPage: CartPage | undefined;

  await test.step("1) Register a new customer", async () => {
    const appUrl = process.env.WEB_APP_URL || "https://naveenautomationlabs.com/opencart";
    let navigationCompleted = false;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        await page.goto(appUrl, {
          waitUntil: "commit",
          timeout: 60_000,
        });
        navigationCompleted = true;
        break;
      } catch (error) {
        if (attempt === 3) {
          throw error;
        }
      }
    }
    expect(navigationCompleted).toBeTruthy();
    await expect(page).toHaveURL(/naveenautomationlabs\.com\/opencart/);
    const registerPage = await homePage.clickRegister();
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();

    const accountSuccessPage = await registerPage.register(
      firstName,
      lastName,
      email,
      telephone,
      password,
    );
    expect(await accountSuccessPage.isAccountCreatedExists()).toBeTruthy();

    await accountSuccessPage.clickContinue();
  });

  await test.step("2) Log out and log in again", async () => {
    const logoutPage = await homePage.clickLogout();
    expect(await logoutPage.isLogoutPageExists()).toBeTruthy();

    const logoutHomePage = await logoutPage.clickContinue();
    const loginPage = await logoutHomePage.clickLogin();
    expect(await loginPage.isLoginPageExists()).toBeTruthy();

    const myAccountPage = await loginPage.login(email, password);
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step("3) Search for and open the product", async () => {
    const searchPage = await homePage.searchProduct(productName);
    expect(await searchPage.isSearchPageExists()).toBeTruthy();

    const productPage = await searchPage.openProduct(productName);
    expect(await productPage.isProductPageExists()).toBeTruthy();

    await test.step("4) Add the product to the cart", async () => {
      await productPage.addToCart(productQuantity);
      expect(await productPage.isSuccessAlertExists()).toBeTruthy();
      cartPage = await productPage.openCart();
    });
  });

  await test.step("5) Validate the shopping cart", async () => {
    expect(cartPage).toBeDefined();
    expect(await cartPage!.isCartPageExists()).toBeTruthy();
    expect(await cartPage!.isProductInCart(productName)).toBeTruthy();
    expect(await cartPage!.getQuantity(productName)).toBe(productQuantity);

    const unitPriceCells = await cartPage!.getUnitPrice(productName);
    expect(unitPriceCells.join(" ")).toContain(totalPrice);

    const cartTotal = await cartPage!.getCartTotal();
    expect(cartTotal).toContain(totalPrice);
  });

  expect(pageErrors).toEqual([]);
  console.log("✅ OpenCart end-to-end shopping journey completed successfully!");
});
