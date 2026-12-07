import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorld } from "../Support/CustomWorld";
import { TestData } from "../TestData/TestData";

Given("User launches TTWeb application", async function (this: CustomWorld) {
    this.currentContext = "login";
    await this.page.goto(TestData.application.url, { waitUntil: "domcontentloaded" });
    await this.page.waitForLoadState("networkidle").catch(() => {});
});

Then("Verify Login page is displayed", async function (this: CustomWorld) {
    await this.pageFixture.loginPage.verifyLoginPageIsDisplayed();
});

When("User logs in with valid credentials", async function (this: CustomWorld) {
    await this.pageFixture.loginPage.enterUsername(TestData.user.username);
    await this.pageFixture.loginPage.enterPassword(TestData.user.password);
    await this.pageFixture.loginPage.clickLoginButton();
    await this.page.waitForLoadState("networkidle").catch(() => {});
});

Then("Verify Dashboard page is displayed", async function (this: CustomWorld) {
    await this.pageFixture.dashboardPage.verifyDashboardIsDisplayed();
});

When("User navigates to My Timecard", async function (this: CustomWorld) {
    this.currentContext = "myTimecard";
    await this.pageFixture.dashboardPage.clickMyTimecard();
    await this.page.waitForLoadState("networkidle").catch(() => {});
    await this.pageFixture.myTimecardPage.verifyMyTimecardPageIsDisplayed();
});

When("User submits timesheet report", async function (this: CustomWorld) {
    await this.pageFixture.myTimecardPage.submitTimesheetReport();
    await this.page.waitForLoadState("networkidle").catch(() => {});
});

Then("Verify My Timecard report is displayed", async function (this: CustomWorld) {
    await this.pageFixture.myTimecardPage.verifyMyTimecardPageIsDisplayed()
});

When("User opens User Manual", async function (this: CustomWorld) {
    await this.pageFixture.dashboardPage.clickUserManual();
    await this.page.waitForLoadState("networkidle").catch(() => {});
});

Then("Verify User Manual page is opened for User", async function (this: CustomWorld) {
    await this.pageFixture.userManualPage.verifyUserManualPageIsOpened();
});

When("User opens Video Guide", async function (this: CustomWorld) {
    await this.pageFixture.dashboardPage.clickVideoGuide();
    await this.page.waitForLoadState("networkidle").catch(() => {});
});

Then("Verify Video Guide page is opened for User", async function (this: CustomWorld) {
    await this.pageFixture.videoGuidePage.verifyVideoGuidePageIsOpened();
});

When("User logs out", async function (this: CustomWorld) {
    await this.pageFixture.dashboardPage.clickLogout();
});

Then("Verify user is logged out successfully", async function (this: CustomWorld) {
    await this.pageFixture.loginPage.verifyLoginPageIsDisplayed();
});
