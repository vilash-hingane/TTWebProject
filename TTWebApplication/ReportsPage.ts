import { Page, expect } from "@playwright/test";

export class ReportsPage {
    constructor(private page: Page) {}

    private pageMarker = this.page.locator("#reportsContainer"); // TODO: confirm selector
    private teamMemberDropdown = this.page.locator("#ddlTeamMember");
    private startDateInput = this.page.locator("#txtStartDate");
    private endDateInput = this.page.locator("#txtEndDate");
    private submitButton = this.page.locator("#btnSubmit");
    private reportData = this.page.locator("#reportDataTable");    // TODO: confirm selector
    private downloadButton = this.page.locator("button:has-text('Download'), a:has-text('Download')");

    async verifyReportsPageIsDisplayed() {
        await expect(this.teamMemberDropdown).toBeVisible({ timeout: 15000 });
    }

    async selectTeamMember(teamMember: string) {
        await this.teamMemberDropdown.click();
        await this.page.locator(`text=${teamMember}`).click();
    }

    async enterStartDate(date: string) {
        await this.startDateInput.fill(date);
    }

    async enterEndDate(date: string) {
        await this.endDateInput.fill(date);
    }

    async clickSubmitButton() {
        await this.submitButton.click();
    }

    async verifyReportDataIsDisplayed() {
        await expect(this.reportData).toBeVisible({ timeout: 15000 });
    }

    async downloadReport() {
        await this.downloadButton.click();
    }
}
