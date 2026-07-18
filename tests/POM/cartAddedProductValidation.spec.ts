import { expect,test } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { HomePage } from "../../pages/HomePage";
import { CartPage } from "../../pages/CartPage";

test("Verify product added into cart",async({page})=>{
const loginPage=new LoginPage(page);
await loginPage.openApplication();
await loginPage.login("standard_user","secret_sauce");
const homePage= new HomePage(page);
    await expect(homePage.swagLab).toBeVisible();
    await homePage.clickFirstProduct();
    expect(await homePage.cart.innerText()).toContain("1");
    await expect(homePage.remove).toBeVisible();
    await homePage.clickCartButton();
    const cartPage= new CartPage(page);
    expect(await cartPage.isProductAdded()).toBeTruthy();
})
