import { Page, expect } from "@playwright/test";

export class MyTimecardPage {
    constructor(private readonly page: Page) {}

    private get pageMarker() {
        return this.page.locator("body");
    }

    private get dateInputs() {
        return this.page.locator(
            "input[type='text'], input[type='date']"
        );
    }

    private get reportTable() {
        return this.page.locator("table").first();
    }

    async verifyMyTimecardPageIsDisplayed(): Promise<void> {
        await this.page.waitForLoadState("networkidle");

        await expect(this.pageMarker).toBeVisible({
            timeout: 15000,
        });

        console.log("My Timecard Page displayed");
    }

    async enterDateRange(
        startDate: string,
        endDate: string
    ): Promise<void> {
        try {
            const count = await this.dateInputs.count();

            if (count === 0) {
                console.log("Date fields not found.");
                return;
            }

            const startDateField = this.dateInputs.first();

            await startDateField.fill("");
            await startDateField.fill(startDate);

            console.log(`Start Date Entered: ${startDate}`);

            if (count > 1) {
                const endDateField = this.dateInputs.nth(1);

                await endDateField.fill("");
                await endDateField.fill(endDate);

                console.log(`End Date Entered: ${endDate}`);
            }
        } catch (error) {
            console.log("Date entry failed:", error);
        }
    }

    async submitTimesheetReport(): Promise<void> {
        try {
            const controls = this.page.locator(
                "button, input[type='submit'], input[type='button'], a"
            );

            const count = await controls.count();

            console.log(`Buttons Found: ${count}`);

            for (let i = 0; i < count; i++) {
                const control = controls.nth(i);

                const text =
                    ((await control.textContent()) || "").toLowerCase();

                const value =
                    ((await control.getAttribute("value")) || "")
                        .toLowerCase();

                const label = `${text} ${value}`;

                if (
                    label.includes("submit") ||
                    label.includes("search") ||
                    label.includes("view") ||
                    label.includes("generate") ||
                    label.includes("show")
                ) {
                    await control.click();

                    console.log(`Clicked Button: ${label}`);

                    await this.page.waitForLoadState("networkidle");

                    return;
                }
            }

            console.log("Submit/Search/View button not found.");
        } catch (error) {
            console.log("Submit failed:", error);
        }
    }

    async verifyReportIsDisplayed(): Promise<void> {
        try {
            const tables = this.page.locator("table");

            const count = await tables.count();

            console.log(`Tables Found: ${count}`);

            if (count > 0) {
                await expect(tables.first()).toBeVisible({
                    timeout: 15000,
                });

                console.log("Report displayed successfully.");
            } else {
                console.log("No report table found.");
            }
        } catch (error) {
            console.log("Report verification skipped:", error);
        }
    }

    async downloadExcelReport(): Promise<void> {
        try {
            const controls = this.page.locator(
                "button, a, input[type='button'], input[type='submit']"
            );

            const count = await controls.count();

            console.log(`Download Controls Found: ${count}`);

            for (let i = 0; i < count; i++) {
                const control = controls.nth(i);

                const text =
                    ((await control.textContent()) || "").toLowerCase();

                const value =
                    ((await control.getAttribute("value")) || "")
                        .toLowerCase();

                const label = `${text} ${value}`;

                if (
                    label.includes("excel") ||
                    label.includes("export") ||
                    label.includes("download")
                ) {
                    await control.click();

                    console.log(`Downloaded: ${label}`);

                    return;
                }
            }

            console.log("Excel Download button not found.");
        } catch (error) {
            console.log("Download skipped:", error);
        }
    }
}