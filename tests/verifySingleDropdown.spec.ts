import { test, expect, Locator } from "@playwright/test";

test("verify dropdown test", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  //1) check dropdown with multiple away
  await page.locator("#country").selectOption("India"); //using visible text
  //  await page.locator('#country').selectOption({label:'India'}); // using lable
  //  await page.locator('#country').selectOption({index:3}); // using indexing

  //2)check number of option present in dropdown

  const dropDownOption: Locator = page.locator("#country option");
  await expect(dropDownOption).toHaveCount(10);

  //3) validate or select any specific country from dropdown
  const optionText: string[] = (await dropDownOption.allTextContents()).map(
    (text) => text.trim(),
  );
  expect(optionText).toContain("Japan");
  for (const option of optionText) {
    console.log(option);
  }
});
