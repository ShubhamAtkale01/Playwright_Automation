import { test, expect, Locator } from "@playwright/test";

test("Verify text with xpath", async ({ page }) => {
  await page.goto("https://demowebshop.tricentis.com");

  //1. xpath

  const homePageLocator: Locator = page.locator(
    "//img[@alt='Tricentis Demo Web Shop']",
  );

  await expect(homePageLocator).toBeVisible();

  //2. contains() use multiple elemet and single element how to get

  const product: Locator = page.locator("//h2/a[contains(@href,'computer')]");
  const totalCount: number = await product.count();

  //print
  console.log("Total Items: ", totalCount);
  expect(totalCount).toBeGreaterThan(0);

  console.log("first product: ", await product.first().textContent()); //get first product
  console.log("Last product: ", await product.last().textContent()); //get last product
  console.log("Second product: ", await product.nth(3).textContent()); //get 3 place product

  //getting all product in to an array

  let productTitles: string[] = await product.allTextContents(); //let is variable

  console.log("form for loop :");
  for (let pd of productTitles) {
    console.log(pd);
  }

  //3. start-with

  const xpathStartWIth: Locator = page.locator(
    "//h2/a[starts-with(@href,'/simple')]",
  );
  const countLocator: Number = await xpathStartWIth.count();
  expect(countLocator).toBeGreaterThan(0);

  //last()
  const lastIteam: Locator = page.locator(
    "//div[@class='column follow-us']//li[last()]",
  );
  expect(lastIteam).toBeVisible();
  console.log("Last List Iteam: ", lastIteam);
});
