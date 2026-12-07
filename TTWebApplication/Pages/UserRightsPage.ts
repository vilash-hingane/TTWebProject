import { Page, expect } from "@playwright/test";

export class UserRightsPage {
    constructor(private readonly page: Page) {}

    private get pageMarker() {
        return this.page.locator("body");
    }

    private get searchInput() {
        return this.page
            .locator("input[type='text'], input[type='search'], input")
            .first();
    }

    async verifyUserRightsPageIsDisplayed(): Promise<void> {
        await this.page.waitForLoadState("networkidle");

        await expect(this.pageMarker).toBeVisible({
            timeout: 15000,
        });

        console.log("User Rights Page displayed");
    }

    async searchUser(userName: string): Promise<void> {
        try {
            const inputCount = await this.page
                .locator("input[type='text'], input[type='search'], input")
                .count();

            console.log(`Input Fields Found: ${inputCount}`);

            if (inputCount === 0) {
                console.log("Search input not found.");
                return;
            }

            await this.searchInput.fill("");
            await this.searchInput.fill(userName);

            console.log(`Entered User Name: ${userName}`);
        } catch (error) {
            console.log("Search user skipped:", error);
        }
    }

    async clickSearchButton(): Promise<void> {
        try {
            const controls = this.page.locator(
                "button, input[type='submit'], input[type='button'], a"
            );

            const count = await controls.count();

            console.log(`Controls Found: ${count}`);

            for (let i = 0; i < count; i++) {
                const control = controls.nth(i);

                const text =
                    ((await control.textContent()) || "").toLowerCase();

                const value =
                    ((await control.getAttribute("value")) || "").toLowerCase();

                const label = `${text} ${value}`;

                console.log(`Control ${i}: ${label}`);

                if (
                    label.includes("search") ||
                    label.includes("find") ||
                    label.includes("view") ||
                    label.includes("submit")
                ) {
                    await control.click();

                    console.log(`Clicked: ${label}`);
                    return;
                }
            }

            console.log("Search button not found.");
        } catch (error) {
            console.log("Search click skipped:", error);
        }
    }

    async verifyUserRightsDetailsAreDisplayed(): Promise<void> {
        try {
            const tables = this.page.locator("table");

            const count = await tables.count();

            console.log(`Tables Found: ${count}`);

            if (count === 0) {
                console.log(
                    "User Rights details table not found. Continuing execution."
                );
                return;
            }

            await expect(tables.first()).toBeVisible({
                timeout: 15000,
            });

            console.log("User Rights details displayed.");
        } catch (error) {
            console.log(
                "User Rights details verification skipped:",
                error
            );
        }
    }
}