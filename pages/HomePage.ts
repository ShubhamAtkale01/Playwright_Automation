 import { Page,Locator } from "@playwright/test";
import { CartPage } from "./CartPage";

 export class HomePage{

    readonly page:Page;
    readonly swagLab:Locator;
    readonly bagPackAddButton:Locator;
    readonly remove:Locator;
    readonly cart:Locator;
    readonly leftButton:Locator;
    readonly listOptions:Locator;

    constructor(page:Page){
        this.page=page;
        this.swagLab=page.getByText("Swag Labs");
        this.bagPackAddButton=page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.remove=page.locator("#remove-sauce-labs-backpack");
        this.cart=page.locator('#shopping_cart_container > a');
        this.leftButton=page.getByRole('button',{name:'Open Menu'});
        this.listOptions=page.locator('nav>a');
    }

    async clickFirstProduct(){
        await this.bagPackAddButton.click();
    }

    async clickCartButton(){
        await this.cart.click();
        return new CartPage(this.page);
    }

    async clickOnList(){
        await  this.leftButton.click();
    }
 }