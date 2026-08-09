import { Page, Locator } from "@playwright/test";
import HomePage from "./HomePage";

export default class LoginPage {
  readonly page: Page;
  readonly userName: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userName = page.locator("#user-name");
    this.password = page.locator("#password");
    this.loginButton = page.locator("#login-button");
  }

  async openApplication() {
    await this.page.goto("https://www.saucedemo.com/");
  }

  async login(user: string, pass: string): Promise<HomePage> {
    await this.userName.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
    return new HomePage(this.page);
  }
}
