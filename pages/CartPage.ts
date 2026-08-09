import { Page, Locator } from "@playwright/test";

export default class CartPage {
  readonly page: Page;
  readonly cartLogo: Locator;
  readonly sauceBackPackProduct: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLogo = page.getByText("Your Cart");
    this.sauceBackPackProduct = page.getByText("Sauce Labs Backpack");
  }

  async isProductAdded(): Promise<boolean> {
    return await this.sauceBackPackProduct.isVisible();
  }
}
