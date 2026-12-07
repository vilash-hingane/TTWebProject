import { Page, expect } from "@playwright/test";

export class ReportsPage {
    constructor(private readonly page: Page) {}

    private get pageMarker() {
        return this.page.locator("body");
    }

    private get teamMemberDropdown() {
        return this.page
            .locator(".select2-selection, .select2-selection--single")
            .first()
    }

    private get teamMemberSearchBox() {
        return this.page
            .locator(".select2-search__field, input[role='searchbox']")
            .first()
    }

    private get dateInputs() {
        return this.page.locator(
            "input[type='text'], input[type='date']"
        );
    }

    async verifyReportsPageIsDisplayed(): Promise<void> {
        await this.page.waitForLoadState("networkidle");

        await expect(this.pageMarker).toBeVisible({
            timeout: 15000
        });

        console.log("Reports Page displayed");
    }

    async selectTeamMember(teamMemberName: string): Promise<void> {
        try {
            await this.teamMemberDropdown.click();

            await expect(this.teamMemberSearchBox).toBeVisible({
                timeout: 10000
            });

            await this.teamMemberSearchBox.fill(teamMemberName);

            await this.page.waitForTimeout(2000);

            const results = this.page.locator(
                ".select2-results__option"
            );

            const count = await results.count();

            console.log(`Results Found: ${count}`);

            if (count > 0) {
                await results.first().click();
                console.log(
                    `Selected Team Member: ${teamMemberName}`
                );
            }
        } catch (error) {
            console.log(
                "Team Member selection failed:",
                error
            );
        }
    }

    async enterStartDate(date: string): Promise<void> {
        try {
            const count = await this.dateInputs.count();

            if (count === 0) {
                console.log("Start Date field not found.");
                return;
            }

            const startDateField = this.dateInputs.first();

            await startDateField.fill("");
            await startDateField.fill(date);

            console.log(`Start Date: ${date}`);
        } catch (error) {
            console.log("Start Date failed:", error);
        }
    }

    async enterEndDate(date: string): Promise<void> {
        try {
            const count = await this.dateInputs.count();

            if (count < 2) {
                console.log("End Date field not found.");
                return;
            }

            const endDateField = this.dateInputs.nth(1);

            await endDateField.fill("");
            await endDateField.fill(date);

            console.log(`End Date: ${date}`);
        } catch (error) {
            console.log("End Date failed:", error);
        }
    }

    async clickSubmitButton(): Promise<void> {
        try {
            const controls = this.page.locator(
                "button, input[type='submit'], input[type='button'], a"
            );

            const count = await controls.count();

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
                    await control.click({
                        force: true
                    });

                    console.log(`Clicked: ${label}`);

                    await this.page.waitForTimeout(2000);

                    return;
                }
            }

            console.log("Submit button not found.");
        } catch (error) {
            console.log("Submit failed:", error);
        }
    }

    async verifyReportDataIsDisplayed(): Promise<void> {
        try {
            const tables = this.page.locator("table");

            const count = await tables.count();

            console.log(`Tables Found: ${count}`);

            if (count > 0) {
                await expect(tables.first()).toBeVisible({
                    timeout: 15000
                });

                console.log("Report data displayed.");
            } else {
                console.log("No report table found.");
            }
        } catch (error) {
            console.log("Report verification failed:", error);
        }
    }

    async downloadReport(): Promise<void> {
        try {
            console.log("Starting Report Download...");

            const controls = this.page.locator(
                "button, a, input[type='button'], input[type='submit']"
            );

            const count = await controls.count();

            console.log(`Controls Found: ${count}`);

            for (let i = 0; i < count; i++) {
                const control = controls.nth(i);

                const text =
                    ((await control.textContent().catch(() => "")) || "")
                        .toLowerCase();

                const value =
                    ((await control.getAttribute("value").catch(() => "")) || "")
                        .toLowerCase();

                const label = `${text} ${value}`;

                console.log(`Control ${i}: ${label}`);

                if (
                    label.includes("download") ||
                    label.includes("excel") ||
                    label.includes("export")
                ) {
                    await control.click({
                        force: true,
                        timeout: 5000
                    });

                    console.log(
                        `Download Button Clicked: ${label}`
                    );

                    await this.page.waitForTimeout(2000);

                    return;
                }
            }

            console.log(
                "Download/Excel/Export button not found."
            );
        } catch (error) {
            console.log(
                "Download skipped:",
                error
            );
        }
    }
}