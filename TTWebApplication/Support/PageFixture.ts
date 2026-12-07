import { Page } from "@playwright/test";
import { LoginPage } from "../Pages/LoginPage";
import { DashboardPage } from "../Pages/DashboardPage";
import { HomePage } from "../Pages/HomePage";
import { TimecardReportPage } from "../Pages/TimecardReportPage";
import { MyCardReportPage } from "../Pages/MyCardReportPage";
import { ReportsPage } from "../Pages/ReportsPage";
import { UserRightsPage } from "../Pages/UserRightsPage";
import { UserManualPage } from "../Pages/UserManualPage";
import { VideoGuidePage } from "../Pages/VideoGuidePage";
import { MyTimecardPage } from "../Pages/MyTimecardPage";

export class PageFixture {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    homePage: HomePage;
    myTimecardPage: MyTimecardPage
    timecardReportPage: TimecardReportPage;
    myCardReportPage: MyCardReportPage;
    reportsPage: ReportsPage;
    userRightsPage: UserRightsPage;
    userManualPage: UserManualPage;
    videoGuidePage: VideoGuidePage;

    constructor(page: Page) {
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.homePage = new HomePage(page);
        this.myTimecardPage= new MyTimecardPage(page);
        this.timecardReportPage = new TimecardReportPage(page);
        this.myCardReportPage = new MyCardReportPage(page);
        this.reportsPage = new ReportsPage(page);
        this.userRightsPage = new UserRightsPage(page);
        this.userManualPage = new UserManualPage(page);
        this.videoGuidePage = new VideoGuidePage(page);
    }
}
