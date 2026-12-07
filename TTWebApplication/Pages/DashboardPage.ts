import { Page, expect } from "@playwright/test";

export class DashboardPage {
    constructor(private page: Page) {}

    // Selectors
    private myTimecardLink = this.page.locator("a:has-text('My Timecard')");
    private userManualLink = this.page.locator("a:has-text('User Manual')");
    private videoGuideLink = this.page.locator("a:has-text('Video Guide')");
    private logoutLink = this.page.locator("a:has-text('Logout')");

    // Verification
    async verifyDashboardIsDisplayed() {
        await expect(this.page).toHaveURL(/\/PunchInOut\/PunchInOut(?:[/?#]|$)/);

        await expect(this.logoutLink).toBeVisible({
            timeout: 15000,
        });
    }

    // Actions
    async clickMyTimecard() {
        await this.myTimecardLink.click();
    }

    async clickUserManual() {
        await this.userManualLink.click();
    }

    async clickVideoGuide() {
        await this.videoGuideLink.click();
    }

    async clickLogout() {
        await this.logoutLink.click();
    }
}