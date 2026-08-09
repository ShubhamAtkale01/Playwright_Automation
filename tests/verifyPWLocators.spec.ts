import { test, expect, Locator } from "@playwright/test";

test("Verify Locators", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  const homePageText: Locator = page.getByText(
    "For Selenium, Cypress & Playwright",
  );

  //await expect(homePageText).toBeVisible();
  //OR we can do like this also
  // await expect(page.getByText("For Selenium, Cypress & Playwright")).toBeVisible();

  //page.getByRole() to locate by explicit and implicit accessibility attributes.
  //Role locators include buttons, checkboxes, headings, links, lists, tables, and many more and follow W3C specifications for ARIA role,
  // ARIA attributes and accessible name. Note that many html elements like <button> have an implicitly defined role that is recognized by the role locator.
  page.getByRole("heading", { name: "Automation Testing Practice" });
  await expect(
    page.getByRole("heading", { name: "Automation Testing Practice" }),
  ).toBeVisible();

  /*
//page.getByLabel() to locate a form control by associated label's text.
await page.getByLabel("Name:").fill("Shubham");
await page.getByLabel("Email:").fill("abc123@gmail.com");

//page.getByPlaceholder() to locate an input by placeholder.
page.getByPlaceholder("Enter Name").fill("Shubham");
*/
});
