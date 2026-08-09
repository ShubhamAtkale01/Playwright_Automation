import { test, expect } from "@playwright/test";
import HomePage from "../../pages/HomePage";
import LoginPage from "../../pages/LoginPage";

let loginPage: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.openApplication();
  homePage = await loginPage.login("standard_user", "secret_sauce");
});

test("Verify Login Success", async ({ page }) => {
  expect(await homePage.isTitleShown()).toBe(true);
});

test("Verify All Options From List", async ({ page }) => {
  await homePage.clickOnList();
  expect(await homePage.getCount(homePage.listOptions)).toBe(4);
});
