import { Before, After, BeforeAll, AfterAll, Status } from "@cucumber/cucumber";
import { chromium, Browser, BrowserContext, } from "@playwright/test";
import { CustomWorld } from "./CustomWorld";
import { PageFixture } from "./PageFixture";
import { setDefaultTimeout } from "@cucumber/cucumber";
setDefaultTimeout(60000);

let browser: Browser;
let context: BrowserContext;

BeforeAll(async function () {
    browser = await chromium.launch({
        headless: false, // set true for CI
        slowMo: 50,
    });
});

Before(async function (this: CustomWorld) {
    context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    this.page = await context.newPage();
    this.pageFixture = new PageFixture(this.page);
    this.currentContext = "";
});

After(async function (this: CustomWorld, { result }) {
    if (result?.status === Status.FAILED) {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, "image/png");
    }
    // Close the context if the scenario itself didn't already close the page
    // via the "Close the browser" step.
    if (!this.page.isClosed()) {
        await context.close();
    } else {
        await context.close().catch(() => {});
    }
});

AfterAll(async function () {
    await browser.close();
});
