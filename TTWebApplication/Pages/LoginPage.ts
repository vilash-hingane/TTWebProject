import { Page, expect } from "@playwright/test";

export class LoginPage {
    constructor(private page: Page) {}
private usernameInput = this.page.locator("#UserName");
private passwordInput = this.page.locator("#Password");
private signInButton = this.page.getByRole("button", { name: "Sign in" });

    async verifyLoginPageIsDisplayed() {
        await expect(this.usernameInput).toBeVisible({ timeout: 10000 });
    }

    async enterUsername(username: string) {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickLoginButton() {
        await this.signInButton.click();
    }
}