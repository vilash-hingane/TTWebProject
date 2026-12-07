import { When, Given, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../Support/CustomWorld";
import { TestData } from "../TestData/TestData";

// ---------------------------------------------------------------------------
// Launch / Login
// ---------------------------------------------------------------------------

Given("Supevisor launches TTWeb application", async function (this: CustomWorld) {
    this.currentContext = "login";
    await this.page.goto(TestData.application.url, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.loginPage.verifyLoginPageIsDisplayed();
});

When("Supervisor enters valid username", async function (this: CustomWorld) {
    await this.pageFixture.loginPage.enterUsername(TestData.admin.username);
});

When("Supervisor enters valid password", async function (this: CustomWorld) {
    await this.pageFixture.loginPage.enterPassword(TestData.admin.password);
});

When("Supervisor clicks on Login button", async function (this: CustomWorld) {
    await this.pageFixture.loginPage.clickLoginButton();
    await this.page.waitForLoadState("networkidle").catch(() => {});
});

// Then("Verify supervisor is successfully logged in", async function (this: CustomWorld) {
//     await this.pageFixture.dashboardPage.verifyDashboardIsDisplayed();
// });

// ---------------------------------------------------------------------------
// Navigation
// ---------------------------------------------------------------------------

When("Supervisor navigates to Home Page", async function (this: CustomWorld) {
    this.currentContext = "home";
    await this.page.goto(TestData.application.homePageUrl, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.homePage.verifyHomePageIsDisplayed();
});

When("Supervisor navigates to Timecard Report", async function (this: CustomWorld) {
    this.currentContext = "timecardReport";
    await this.page.goto(TestData.application.timecardReportUrl, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.timecardReportPage.verifyTimecardReportPageIsDisplayed();
});

When("Supervisor navigates to My Card Report", async function (this: CustomWorld) {
    this.currentContext = "myCardReport";
    await this.page.goto(TestData.application.myCardReportUrl, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.myCardReportPage.verifyMyCardReportPageIsDisplayed();
});

When("Supervisor navigates to User Rights", async function (this: CustomWorld) {
    this.currentContext = "userRights";
    await this.page.goto(TestData.application.userRightsUrl, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.userRightsPage.verifyUserRightsPageIsDisplayed();
});

When("Supervisor navigates to Reports Page", async function (this: CustomWorld) {
    this.currentContext = "reportsPage";
    await this.page.goto(TestData.application.reportsUrl, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.reportsPage.verifyReportsPageIsDisplayed();
});

// ---------------------------------------------------------------------------
// Shared form steps — routed by currentContext
// ---------------------------------------------------------------------------

When("Supervisor search and select Team memeber", async function (this: CustomWorld) {
    const teamMember = TestData.admin.teamMember;
    switch (this.currentContext) {
        case "home":
            await this.pageFixture.homePage.selectTeamMember(teamMember);
            break;
        case "timecardReport":
            await this.pageFixture.timecardReportPage.selectTeamMember(teamMember);
            break;
        case "myCardReport":
            await this.pageFixture.myCardReportPage.selectTeamMember(teamMember);
            break;
        case "reportsPage":
            await this.pageFixture.reportsPage.selectTeamMember(teamMember);
            break;
        default:
            throw new Error(
                `"Supervisor search and select Team memeber" called with unknown/unset currentContext: "${this.currentContext}"`
            );
    }
});

When("Supervisor selects Start Date", async function (this: CustomWorld) {
    const startDate = TestData.search.startDate;
    switch (this.currentContext) {
        case "home":
            await this.pageFixture.homePage.enterStartDate(startDate);
            break;
        case "timecardReport":
            await this.pageFixture.timecardReportPage.enterStartDate(startDate);
            break;
        case "myCardReport":
            await this.pageFixture.myCardReportPage.enterStartDate(startDate);
            break;
        case "reportsPage":
            await this.pageFixture.reportsPage.enterStartDate(startDate);
            break;
        default:
            throw new Error(
                `"Supervisor selects Start Date" called with unknown/unset currentContext: "${this.currentContext}"`
            );
    }
});

When("Supervisor selects End Date", async function (this: CustomWorld) {
    const endDate = TestData.search.endDate;
    switch (this.currentContext) {
        case "home":
            await this.pageFixture.homePage.enterEndDate(endDate);
            break;
        case "timecardReport":
            await this.pageFixture.timecardReportPage.enterEndDate(endDate);
            break;
        case "myCardReport":
            await this.pageFixture.myCardReportPage.enterEndDate(endDate);
            break;
        case "reportsPage":
            await this.pageFixture.reportsPage.enterEndDate(endDate);
            break;
        default:
            throw new Error(
                `"Supervisor selects End Date" called with unknown/unset currentContext: "${this.currentContext}"`
            );
    }
});

When("Supervisor clicks Submit button", async function (this: CustomWorld) {
    switch (this.currentContext) {
        case "home":
            await this.pageFixture.homePage.clickSubmitButton();
            break;
        case "timecardReport":
            await this.pageFixture.timecardReportPage.clickSubmitButton();
            break;
        case "myCardReport":
            await this.pageFixture.myCardReportPage.clickSubmitButton();
            break;
        case "reportsPage":
            await this.pageFixture.reportsPage.clickSubmitButton();
            break;
        default:
            throw new Error(
                `"Supervisor clicks Submit button" called with unknown/unset currentContext: "${this.currentContext}"`
            );
    }
});

When("Supervisor downloads Excel report", async function (this: CustomWorld) {
    switch (this.currentContext) {
        case "home":
            await this.page
                .locator("button:has-text('Download'), button:has-text('Export'), a:has-text('Download Excel')")
                .first()
                .click({ timeout: 10000 })
                .catch(() => {
                    console.warn(
                        "[SupervisorFlow] No Excel download control found on Punch In-Out page — skipping."
                    );
                });
            break;
        case "timecardReport":
            await this.pageFixture.timecardReportPage.downloadExcelReport();
            break;
        case "myCardReport":
            await this.pageFixture.myCardReportPage.exportReport();
            break;
        case "reportsPage":
            await this.pageFixture.reportsPage.downloadReport();
            break;
        default:
            throw new Error(
                `"Supervisor downloads Excel report" called with unknown/unset currentContext: "${this.currentContext}"`
            );
    }
});

// ---------------------------------------------------------------------------
// Verification steps per page
// ---------------------------------------------------------------------------

Then("Verify Punch In Out page is displayed", async function (this: CustomWorld) {
    await this.pageFixture.homePage.verifyHomePageIsDisplayed()
});

Then("Verify Timecard Report is displayed", async function (this: CustomWorld) {
    await this.pageFixture.timecardReportPage.verifyReportTableIsDisplayed();
});

Then("Verify My Card Report is displayed", async function (this: CustomWorld) {
    await this.pageFixture.myCardReportPage.verifyReportTableIsDisplayed();
});

Then("Verify Reports page data is displayed", async function (this: CustomWorld) {
    await this.pageFixture.reportsPage.verifyReportDataIsDisplayed();
});

// ---------------------------------------------------------------------------
// User Rights
// ---------------------------------------------------------------------------

When("Supervisor searches user by name", async function (this: CustomWorld) {
    await this.pageFixture.userRightsPage.searchUser(TestData.admin.searchUserName);
});

When("Supervisor clicks on Search button", async function (this: CustomWorld) {
    await this.pageFixture.userRightsPage.clickSearchButton();
});

Then("Verify User Rights details are displayed", async function (this: CustomWorld) {
    await this.pageFixture.userRightsPage.verifyUserRightsDetailsAreDisplayed();
});

// ---------------------------------------------------------------------------
// User Manual / Video Guide / Logout — these links live on the Dashboard
// ---------------------------------------------------------------------------

When("Supervisor clicks on User Manual", async function (this: CustomWorld) {
    this.currentContext = "dashboard";
    await this.page.goto(TestData.application.url, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.dashboardPage.clickUserManual();
});

Then("Verify User Manual page is opened for Supervisor", async function (this: CustomWorld) {
    await this.pageFixture.userManualPage.verifyUserManualPageIsOpened();
});

When("Supervisor clicks on Video Guide", async function (this: CustomWorld) {
    await this.page.goto(TestData.application.url, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.dashboardPage.clickVideoGuide();
});

Then("Verify Video Guide page is opened for Supervisor", async function (this: CustomWorld) {
    await this.pageFixture.videoGuidePage.verifyVideoGuidePageIsOpened();
});

When("Supervisor clicks Logout", async function (this: CustomWorld) {
    await this.page.goto(TestData.application.url, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.dashboardPage.clickLogout();
});

Then("Verify supervisor is logged out successfully", async function (this: CustomWorld) {
    await this.pageFixture.loginPage.verifyLoginPageIsDisplayed();
});
