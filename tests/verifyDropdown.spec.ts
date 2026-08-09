import { test, expect, Locator } from "@playwright/test";

test("verify auto suggest dropdown", async ({ page }) => {
  await page.goto("https://www.flipkart.com/");
  await page.locator("(//input[@name='q'])[1]").fill("smart");
  await page.waitForTimeout(5000);

  const elementList: Locator = page.locator("ul>li");
  const count = await elementList.count();
  console.log("List of suggested Items :", count);

  // 5th number element how to get
  console.log(await elementList.nth(5).innerText());

  //all element how to get

  for (let i = 0; i < count; i++) {
    console.log(await elementList.nth(i).innerText());
  }
});
