import { test, expect, Locator } from "@playwright/test";

test("verify hidden dropdown", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  );

  await page.locator('input[name="username"]').fill("Admin"); //css locator used
  await page.locator('input[name="password"]').fill("admin123");
  await page.locator('button[type="submit"]').click();

  await page.waitForLoadState("load");
  const dashboardTitle: Locator = page.getByText("Dashboard");

  await expect(dashboardTitle).toBeVisible();
});
