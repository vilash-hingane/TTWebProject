
export const TestData = {
    application: {
        url: "https://ttweb.etechtexas.com/",
        homePageUrl: "https://ttweb.etechtexas.com/TimeCard/MyTeamReport",
        timecardReportUrl: "https://ttweb.etechtexas.com/TimeCard/MyTeamReport",
        myCardReportUrl: "https://ttweb.etechtexas.com/TimeCard/TimeCardReport",
        userRightsUrl: "https://ttweb.etechtexas.com/TimeCard/GetUserRightsData",
        reportsUrl: "https://ttweb.etechtexas.com/TimeCard/GetUpdatedEntryReport",
    },
    user: {
        username: process.env.TT_USER_USERNAME || "vhingane112357",
        password: process.env.TT_USER_PASSWORD || "Welcome123123?",
    },
    admin: {
        username: process.env.TT_SUPERVISOR_USERNAME || "gbhammar111822",
        password: process.env.TT_SUPERVISOR_PASSWORD || "Welcome123123?",
        teamMember: "vilash hingane",
        searchUserName: "vilash hingane",
    },
    search: {
        startDate: "01/01/2025",
        endDate: "01/31/2026",
    },
};
