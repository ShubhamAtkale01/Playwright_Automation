import { test, expect, Locator } from "@playwright/test";

//Input Text Action
test("verify Text Input Actions", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const nameInput: Locator = page.locator("#name");
  await expect(nameInput).toBeVisible();
  await nameInput.fill("Automation");
  const enteredValue: string = await nameInput.inputValue();
  console.log("Enterd Value :", enteredValue);
  expect(enteredValue).toBe("Automation");
  await page.waitForTimeout(300);
});

// Radio Button Action
test("verify Radio Button Action", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const radioButton: Locator = page.locator("#male");
  await expect(radioButton).toBeVisible();
  expect(await radioButton.isChecked()).toBe(false); // checking radio button checked or not
  await radioButton.check();
  await expect(radioButton).toBeChecked();
});

//Checkbox Actions
test.only("Check boxes test", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  const sundayCheckbox: Locator = page.getByLabel("Sunday");
  expect(await sundayCheckbox.isChecked()).toBe(false);
  // await sundayCheckbox.check();
  // await expect(sundayCheckbox).toBeChecked();

  //multiple checkbox how to select and is checked validation

  const days: string[] = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const checkBoxes: Locator[] = days.map((index) => page.getByLabel(index));
  expect(checkBoxes.length).toBe(7);

  for (const checkbox of checkBoxes) {
    checkbox.check();
    await expect(checkbox).toBeChecked();
  }

  //Last 3 check boxes uncheck and assert using slice

  for (const checkbox of checkBoxes.slice(-3)) {
    await checkbox.uncheck();
    await expect(checkbox).not.toBeChecked();
  }
  // await page.waitForTimeout(5000);
});
