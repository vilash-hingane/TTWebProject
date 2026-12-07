import { Page, expect } from "@playwright/test";

export class HomePage {

    constructor(private page: Page) { }

    /**
     * Select team member from Select2 dropdown - optimized for large lists
     */
    async selectTeamMember(memberName: string) {
        try {
            console.log(`[HomePage] Selecting team member: ${memberName}`);
            
            // Wait for the page to be ready
            await this.page.waitForLoadState("networkidle").catch(() => {});
            await this.page.waitForTimeout(1000);
            
            // Get the select element
            const selectElement = this.page.locator('select#EmpID').first();
            const exists = await selectElement.isVisible().catch(() => false);
            
            if (!exists) {
                throw new Error("Employee dropdown not found");
            }
            
            console.log("[HomePage] Found EmpID select element");
            
            // Use evaluate to find and select by value/text efficiently in the DOM
            const selectedValue = await selectElement.evaluate((select: any, targetName: string) => {
                // Search through options for matching name
                for (const option of select.options) {
                    const text = option.textContent?.trim() || '';
                    const value = option.value;
                    
                    // Check if option text includes the target name (case insensitive)
                    if (text.toLowerCase().includes(targetName.toLowerCase())) {
                        // Select this option
                        select.value = value;
                        
                        // Trigger change event for Select2
                        select.dispatchEvent(new Event('change', { bubbles: true }));
                        return value;
                    }
                }
                return null;
            }, memberName);
            
            if (!selectedValue) {
                // If exact match not found, try Select2 search popup approach
                console.log(`[HomePage] Direct match not found, trying Select2 popup approach`);
                const select2Container = this.page.locator('.select2-container');
                if (await select2Container.isVisible().catch(() => false)) {
                    await select2Container.click();
                    await this.page.waitForTimeout(500);
                    
                    // Type the member name in the search box
                    const searchBox = this.page.locator('.select2-search__field');
                    if (await searchBox.isVisible({ timeout: 5000 }).catch(() => false)) {
                        await searchBox.fill(memberName);
                        await this.page.waitForTimeout(1000);
                        
                        // Click the first result
                        const firstResult = this.page.locator('.select2-results__option').first();
                        if (await firstResult.isVisible({ timeout: 5000 }).catch(() => false)) {
                            await firstResult.click();
                            console.log(`[HomePage] Selected via Select2 search: ${memberName}`);
                            await this.page.waitForTimeout(500);
                            return;
                        }
                    }
                }
                throw new Error(`Could not find team member: ${memberName}`);
            }
            
            console.log(`[HomePage] Selected team member with value: ${selectedValue}`);
            await this.page.waitForTimeout(500);
        } catch (error) {
            console.error(`[HomePage] Failed to select team member ${memberName}:`, error);
            throw error;
        }
    }

    /**
     * Enter start date
     */
    async enterStartDate(startDate: string) {
        try {
            console.log(`[HomePage] Entering start date: ${startDate}`);
            
            // Find all input elements
            const inputs = await this.page.locator('input[type="text"], input[type="date"]').all();
            console.log(`[HomePage] Found ${inputs.length} input elements`);
            
            if (inputs.length === 0) {
                throw new Error("No input elements found");
            }
            
            // First input is usually start date
            await inputs[0].fill(startDate);
            console.log(`[HomePage] Start date entered: ${startDate}`);
        } catch (error) {
            console.error(`[HomePage] Failed to enter start date:`, error);
            throw error;
        }
    }

    /**
     * Enter end date
     */
    async enterEndDate(endDate: string) {
        try {
            console.log(`[HomePage] Entering end date: ${endDate}`);
            
            // Find all input elements
            const inputs = await this.page.locator('input[type="text"], input[type="date"]').all();
            console.log(`[HomePage] Found ${inputs.length} input elements for end date`);
            
            if (inputs.length < 2) {
                throw new Error("Not enough input elements found for end date");
            }
            
            // Second input is usually end date
            await inputs[1].fill(endDate);
            console.log(`[HomePage] End date entered: ${endDate}`);
        } catch (error) {
            console.error(`[HomePage] Failed to enter end date:`, error);
            throw error;
        }
    }

    /**
     * Click submit button
     */
    async clickSubmitButton() {
        try {
            console.log("[HomePage] Clicking Submit button");
            
            // Find button with text "Submit"
            const submitBtn = this.page.getByRole("button", { name: /submit/i });
            const count = await submitBtn.count();
            console.log(`[HomePage] Found ${count} submit buttons`);
            
            if (count === 0) {
                throw new Error("Submit button not found");
            }
            
            await submitBtn.first().click();
            await this.page.waitForTimeout(1000);
            console.log("[HomePage] Submit button clicked");
        } catch (error) {
            console.error("[HomePage] Failed to click Submit button:", error);
            throw error;
        }
    }

    /**
     * Verify home page is displayed
     */
    async verifyHomePageIsDisplayed() {
        const selects = await this.page.locator('select, [role="combobox"]').count();
        const inputs = await this.page.locator('input[type="text"], input[type="date"]').count();
        
        if (selects < 1 || inputs < 2) {
            throw new Error("Home page elements not found");
        }
    }

    /**
     * Navigate to Punch In Out page
     */
    async navigateToPunchInOut() {
        const punchInOutBtn = this.page.getByText("Punch In-Out", { exact: false });
        await punchInOutBtn.click();
        await this.page.waitForLoadState("networkidle");
    }

    /**
     * Fill home page form and submit
     */
    async fillAndSubmitForm(teamMember: string, startDate: string, endDate: string) {
        await this.selectTeamMember(teamMember);
        await this.enterStartDate(startDate);
        await this.enterEndDate(endDate);
        await this.clickSubmitButton();
    }

    /**
     * Verify Punch In Out page is displayed
     */
    async verifyPunchInOutPageIsDisplayed() {
        await expect(this.page.getByText("Punch In-Out", { exact: false })).toBeVisible();
    }
}
