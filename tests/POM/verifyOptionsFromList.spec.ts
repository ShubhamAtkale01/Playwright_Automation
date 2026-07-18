import{test,expect} from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { LoginPage } from "../../pages/LoginPage";

test("Verify All Options",async({page})=>{
    const loginPage=new LoginPage(page);
    await loginPage.openApplication();
    await loginPage.login("standard_user","secret_sauce");
    const homePage= new HomePage(page);
    await expect(homePage.swagLab).toBeVisible();
    
})