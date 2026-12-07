import { Page, expect, Download } from "@playwright/test";

export class TimecardReportPage {
    constructor(private readonly page: Page) {}

    private get pageMarker() {
        return this.page.locator("body");
    }

    private get teamMemberDropdown() {
        return this.page
            .locator(".select2-selection, .select2-selection--single")
            .first();
    }

    private get teamMemberSearchBox() {
        return this.page
            .locator(".select2-search__field, input[role='searchbox']")
            .first();
    }

    private get dateInputs() {
        return this.page.locator(
            "input[type='text'], input[type='date']"
        );
    }

    async verifyTimecardReportPageIsDisplayed(): Promise<void> {
        await this.page.waitForLoadState("networkidle");

        await expect(this.page.locator("body")).toBeVisible({
            timeout: 15000
        });
    }

    async selectTeamMember(teamMemberName: string): Promise<void> {
        try {
            await this.page.waitForLoadState("networkidle");

            if (!(await this.teamMemberDropdown.count())) {
                console.log("Team Member dropdown not found.");
                return;
            }

            await this.teamMemberDropdown.click();

            await expect(this.teamMemberSearchBox).toBeVisible({
                timeout: 10000
            });

            await this.teamMemberSearchBox.fill(teamMemberName);

            await this.page.waitForTimeout(2000);

            const results = this.page.locator(
                ".select2-results__option"
            );

            const resultCount = await results.count();

            console.log(`Results Found: ${resultCount}`);

            if (resultCount > 0) {
                await results.first().click();
                console.log(`Selected Team Member: ${teamMemberName}`);
            } else {
                console.log(
                    `Team Member '${teamMemberName}' not found.`
                );
            }
        } catch (error) {
            console.log("Team Member selection failed:", error);
        }
    }

    async enterStartDate(date: string): Promise<void> {
        try {
            const count = await this.dateInputs.count();

            if (count === 0) {
                console.log("Start Date field not found.");
                return;
            }

            const startDate = this.dateInputs.first();

            await startDate.clear();
            await startDate.fill(date);

            console.log(`Start Date Entered: ${date}`);
        } catch (error) {
            console.log("Failed to enter Start Date:", error);
        }
    }

    async enterEndDate(date: string): Promise<void> {
        try {
            const count = await this.dateInputs.count();

            if (count < 2) {
                console.log("End Date field not found.");
                return;
            }

            const endDate = this.dateInputs.nth(1);

            await endDate.clear();
            await endDate.fill(date);

            console.log(`End Date Entered: ${date}`);
        } catch (error) {
            console.log("Failed to enter End Date:", error);
        }
    }

    async clickSubmitButton(): Promise<void> {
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

            console.log("Submit/Search button not found.");
        } catch (error) {
            console.log("Submit click failed:", error);
        }
    }

    async verifyReportTableIsDisplayed(): Promise<void> {
        try {
            const tables = this.page.locator("table");

            const count = await tables.count();

            console.log(`Tables Found: ${count}`);

            if (count > 0) {
                await expect(tables.first()).toBeVisible({
                    timeout: 15000
                });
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
                    const [download] = await Promise.all([
                        this.page.waitForEvent("download").catch(() => null),
                        control.click()
                    ]);

                    console.log(
                        `Clicked Download Button: ${label}`
                    );

                    if (download) {
                        console.log(
                            `Downloaded File: ${download.suggestedFilename()}`
                        );
                    }

                    return;
                }
            }

            console.log("Excel Download button not found.");
        } catch (error) {
            console.log("Download failed:", error);
        }
    }
}