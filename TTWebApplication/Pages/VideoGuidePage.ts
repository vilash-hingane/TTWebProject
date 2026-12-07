import { Page, expect } from "@playwright/test";

export class VideoGuidePage {

    constructor(private page: Page) { }

    // Selectors
    private videoHeading = "text=Video Guide";
    private videoPlayer = "video, [src*='.mp4']";
    private playButton = "button[aria-label='Play']";
    private closeButton = "button:has-text('Close')";
    private videoList = "div.video-list, body";
    private videoItem = "div.video-item, a[href*='.mp4']";

    /**
     * Verify Video Guide page is opened
     */
    async verifyVideoGuidePageIsOpened() {
        await expect(this.page.getByText("Video Guide", { exact: false })).toBeVisible({ timeout: 20000 });
        await expect(this.page.locator("body")).toContainText(/Video Guide|My TimeCard|User Manual|Logout/i, { timeout: 20000 });
    }

    /**
     * Verify video player is displayed
     */
    async verifyVideoPlayerIsDisplayed() {
        await expect(this.page.locator(this.videoPlayer)).toBeVisible();
    }

    /**
     * Play video
     */
    async playVideo() {
        await this.page.click(this.playButton);
        await this.page.waitForTimeout(1000);
    }

    /**
     * Close video guide
     */
    async closeVideoGuide() {
        await this.page.click(this.closeButton);
        await this.page.waitForLoadState("networkidle");
    }

    /**
     * Get video guide page title
     */
    async getVideoGuidePageTitle(): Promise<string> {
        return await this.page.title();
    }

    /**
     * Check if play button is visible
     */
    async isPlayButtonVisible(): Promise<boolean> {
        return await this.page.locator(this.playButton).isVisible();
    }

    /**
     * Get number of videos in list
     */
    async getVideoCount(): Promise<number> {
        return await this.page.locator(this.videoItem).count();
    }

    /**
     * Click on specific video by index
     */
    async selectVideo(index: number) {
        const videos = await this.page.locator(this.videoItem);
        await videos.nth(index).click();
        await this.page.waitForTimeout(1000);
    }
}
