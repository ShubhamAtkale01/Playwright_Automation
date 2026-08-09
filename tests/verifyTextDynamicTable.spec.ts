import { test, expect, Locator } from "@playwright/test";

test("verify dynamic table", async ({ page }) => {
  await page.goto("https://practice.expandtesting.com/dynamic-table");

  const tablePath: Locator = page.locator("table.table tbody");
  await expect(tablePath).toBeVisible();

  const rows: Locator[] = await tablePath.locator("tr").all();

  expect(rows).toHaveLength(4);

  let cpuLoad = "";
  for (const row of rows) {
    const processName: string = await row.locator("td").nth(0).innerText();
    console.log(processName);
    if (processName == "Chrome") {
      cpuLoad = await row.locator("td", { hasText: "%" }).innerText(); //this is playwright locator
      break;
    }
  }

  const yellowTextChrome: string = await page
    .locator("#chrome-cpu")
    .innerText();
  expect(yellowTextChrome).toContain(cpuLoad);

  await page.waitForTimeout(3000);
});
