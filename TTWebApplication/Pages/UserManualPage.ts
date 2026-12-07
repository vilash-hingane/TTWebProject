import { Page, expect } from "@playwright/test";

export class UserManualPage {

    constructor(private page: Page) { }

    // Selectors
    private manualHeading = "text=User Manual";
    private manualContent = "text=Time_Tracker_Web_User_Manual|User Manual";
    private manualPDF = "iframe[src*='manual'], a[href*='UserManual']";
    private downloadButton = "button:has-text('Download')";
    private closeButton = "button:has-text('Close')";

    /**
     * Verify User Manual page is opened
     */
    async verifyUserManualPageIsOpened() {
        await expect(this.page.getByText("User Manual", { exact: false })).toBeVisible({ timeout: 20000 });
        await expect(this.page.locator("body")).toContainText(/User Manual|My TimeCard|Video Guide|Logout/i, { timeout: 20000 });
    }

    /**
     * Verify manual content is displayed
     */
    async verifyManualContentIsDisplayed() {
        await expect(this.page.locator(this.manualContent)).toBeVisible();
    }

    /**
     * Check if PDF viewer is loaded
     */
    async isPDFViewerLoaded(): Promise<boolean> {
        return await this.page.locator(this.manualPDF).isVisible();
    }

    /**
     * Download manual
     */
    async downloadManual() {
        await this.page.click(this.downloadButton);
        await this.page.waitForTimeout(2000);
    }

    /**
     * Close manual
     */
    async closeManual() {
        await this.page.click(this.closeButton);
        await this.page.waitForLoadState("networkidle");
    }

    /**
     * Get manual page title
     */
    async getManualPageTitle(): Promise<string> {
        return await this.page.title();
    }

    /**
     * Check if download button is visible
     */
    async isDownloadButtonVisible(): Promise<boolean> {
        return await this.page.locator(this.downloadButton).isVisible();
    }
}
