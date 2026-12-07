import { setWorldConstructor, World, IWorldOptions } from "@cucumber/cucumber";
import { Page } from "@playwright/test";
import { PageFixture } from "./PageFixture";

export class CustomWorld extends World {
    page!: Page;
    pageFixture!: PageFixture;
    currentContext: string = "";

    constructor(options: IWorldOptions) {
        super(options);
    }
}

setWorldConstructor(CustomWorld);
