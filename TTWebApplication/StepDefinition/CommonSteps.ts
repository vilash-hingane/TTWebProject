import { Then } from "@cucumber/cucumber";
import { CustomWorld } from "../Support/CustomWorld";

// Used at the end of the User Flow scenario.
// The After hook in Hooks.ts also closes the context as a safety net,
// so this just closes the active page/tab if the scenario calls for it explicitly.
Then("Close the browser", async function (this: CustomWorld) {
    await this.page.close();
});
