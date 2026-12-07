# TTWeb Playwright + Cucumber Automation

## What's in this zip
```
PlaywrightAutomationCode/
├── Features/
│   ├── TTWebUser.feature
│   └── TTWebSupervisor.feature
├── Pages/                     (Page Object Model classes)
├── Support/
│   ├── CustomWorld.ts
│   ├── PageFixture.ts
│   └── Hooks.ts
├── StepDefinition/
│   ├── CommonSteps.ts
│   ├── TTWebUser.ts
│   └── TTWeb supervisor.ts
└── TestData/
    └── TestData.ts
```

## Before running

1. **Selectors are placeholders.** Every locator marked `// TODO: confirm selector`
   in `Pages/*.ts` needs to be checked against the real TTWeb DOM (F12 → inspect
   element) and updated. The app selectors (`#ddlTeamMember`, `#txtStartDate`,
   `#txtEndDate`, `#btnSubmit`) were carried over from your original working
   step file and should already be correct; everything else is a best guess.

2. **Credentials.** Add a `.env` file (gitignored) at the project root:
   ```
   TT_USER_USERNAME=...
   TT_USER_PASSWORD=...
   TT_SUPERVISOR_USERNAME=...
   TT_SUPERVISOR_PASSWORD=...
   ```
   and load it via `dotenv` in your Cucumber config or an entry hook, e.g.:
   ```ts
   import "dotenv/config";
   ```
   `TestData.ts` already reads from `process.env` with fallback placeholder
   strings — replace the fallbacks or, better, delete them once `.env` is wired up.

3. **Ambiguous-step fix already applied.** Both feature files now use
   `Verify User Manual page is opened for User` / `for Supervisor` and the
   same pattern for Video Guide, so the two step definition files no longer
   collide.

4. **Team Member selector fix already applied.** The Supervisor feature
   consistently uses `Supervisor search and select Team memeber` in all four
   places (Home, Timecard Report, My Card Report, Reports Page) — the earlier
   version had a typo/missing space in one instance that would have caused an
   "undefined step" error.

5. **Timing fix already applied.** Every navigation `When` step waits for
   `networkidle` before verifying the destination page, closing the race
   condition that caused the original `#ddlTeamMember` not-found failure.

## Install & run

```bash
npm install
npx cucumber-js --require-module ts-node/register --require "PlaywrightAutomationCode/StepDefinition/**/*.ts" --require "PlaywrightAutomationCode/Support/**/*.ts" PlaywrightAutomationCode/Features
```

Adjust the `--require` glob paths and `cucumber.js` config to match your
existing `package.json` scripts if you already have one.

## Still needs your input

- `Pages/*.ts` — swap placeholder selectors for the real ones.
- `MyTimecardPage.ts` and `DashboardPage.ts` methods
  (`clickMyTimecard`, `submitTimesheetReport`, `verifyReportIsDisplayed`,
  `verifyDashboardIsDisplayed`) were invented to satisfy the User Flow feature
  — confirm they match your actual app behavior/selectors.
