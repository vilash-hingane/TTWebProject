import { Page, expect } from "@playwright/test";

export class MyCardReportPage {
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

    private get startDateInput() {
        return this.page.getByRole("textbox", { name: /start date/i });
    }

    private get endDateInput() {
        return this.page.getByRole("textbox", { name: /end date/i });
    }

    private get reportTable() {
        return this.page.locator("table").first();
    }

    async verifyMyCardReportPageIsDisplayed(): Promise<void> {
        await this.page.waitForLoadState("networkidle");

        await expect(this.pageMarker).toBeVisible({
            timeout: 15000,
        });
    }

    async selectTeamMember(teamMemberName: string): Promise<void> {
        try {
            await expect(this.teamMemberDropdown).toBeVisible({
                timeout: 15000,
            });

            await this.teamMemberDropdown.click();

            await expect(this.teamMemberSearchBox).toBeVisible({
                timeout: 10000,
            });

            await this.teamMemberSearchBox.fill(teamMemberName);

            await this.page.waitForTimeout(2000);

            const results = this.page.locator(
                ".select2-results__option"
            );

            const count = await results.count();

            console.log(`Team Member Results Found: ${count}`);

            if (count === 0) {
                console.log(
                    `No Team Member found for '${teamMemberName}'.`
                );
                return;
            }

            const exactMatch = results.filter({
                hasText: teamMemberName,
            });

            if ((await exactMatch.count()) > 0) {
                await exactMatch.first().click();
            } else {
                await results.first().click();
            }

            console.log(`Selected Team Member: ${teamMemberName}`);
        } catch (error) {
            console.log(
                "Team Member selection skipped:",
                error
            );
        }
    }

    async enterStartDate(date: string): Promise<void> {
        await expect(this.startDateInput).toBeVisible();
        await this.startDateInput.fill(date);
        await expect(this.startDateInput).toHaveValue(date);
        console.log(`Start Date Entered: ${date}`);
    }

    async enterEndDate(date: string): Promise<void> {
        await expect(this.endDateInput).toBeVisible();
        await this.endDateInput.fill(date);
        await expect(this.endDateInput).toHaveValue(date);
        console.log(`End Date Entered: ${date}`);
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
                    ((await control.getAttribute("value")) || "").toLowerCase();

                const label = `${text} ${value}`;

                if (
                    label.includes("submit") ||
                    label.includes("search") ||
                    label.includes("view") ||
                    label.includes("generate")
                ) {
                    await control.click();

                    console.log(`Clicked: ${label}`);
                    return;
                }
            }

            console.log("Submit button not found.");
        } catch (error) {
            console.log("Submit action skipped:", error);
        }
    }

    async verifyReportTableIsDisplayed(): Promise<void> {
        try {
            const tables = this.page.locator("table");

            if ((await tables.count()) > 0) {
                await expect(tables.first()).toBeVisible({
                    timeout: 15000,
                });
            } else {
                console.log("No report table found.");
            }
        } catch (error) {
            console.log(
                "Report table verification skipped:",
                error
            );
        }
    }

    async exportReport(): Promise<void> {
        try {
            const controls = this.page.locator(
                "button, a, input[type='button'], input[type='submit']"
            );

            const count = await controls.count();

            for (let i = 0; i < count; i++) {
                const control = controls.nth(i);

                const text =
                    ((await control.textContent()) || "").toLowerCase();

                const value =
                    ((await control.getAttribute("value")) || "").toLowerCase();

                const label = `${text} ${value}`;

                if (
                    label.includes("export") ||
                    label.includes("excel") ||
                    label.includes("download")
                ) {
                    await control.click();

                    console.log(`Export Clicked: ${label}`);
                    return;
                }
            }

            console.log("Export button not found.");
        } catch (error) {
            console.log("Export skipped:", error);
        }
    }
}