import { expect, test } from "@playwright/test";
import HomePage from "../../pages/HomePage";
import LoginPage from "../../pages/LoginPage";
import CartPage from "../../pages/cartPage";

let loginPage: LoginPage;
let homePage: HomePage;
let cartPage: CartPage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.openApplication();
  homePage = await loginPage.login("standard_user", "secret_sauce");
});

test("Verify Login Success", async ({ page }) => {
  expect(await homePage.isTitleShown()).toBe(true);
});

test("Verify product added into cart", async ({ page }) => {
  await homePage.clickFirstProduct();
  cartPage = await homePage.clickCartButton();
  expect(await cartPage.isProductAdded()).toBe(true);
});
