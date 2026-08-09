import { test, expect, Locator } from "@playwright/test";

test("Verify locators with multiple way", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com/");

  //1. self axes
  const registerText: Locator = page.locator("//a[text()='Register']/self::a");
  await expect(registerText).toHaveText("Register"); // verifying is text is present in the element.

  const tabButtons: Locator = page.locator(
    "//div[@class='header-links-wrapper']",
  );
  await expect(tabButtons).toContainText("Register");
  console.log(await tabButtons.textContent()); // to get all text from that element

  //2. child
  const childElement: Locator = page.locator(
    "//div[@class='poll']//ul/child::li",
  );
  expect(childElement).toHaveCount(4); //to comparing number of element in it

  //3. ancestor
  const ancestorElement: Locator = page.locator(
    "//a[text()='Contact us']//ancestor::div[@class='footer-menu-wrapper']",
  );
  await expect(ancestorElement).toContainText("Blog");
});
