Feature: TTWeb Application Validation

  Background:
    Given User launches TTWeb application
    Then Verify Login page is displayed

  @UserFlow
  Scenario: Verify User Flow
    When User logs in with valid credentials
    Then Verify Dashboard page is displayed
    When User navigates to My Timecard
    And User submits timesheet report
    Then Verify My Timecard report is displayed
    When User opens User Manual
    Then Verify User Manual page is opened for User
    When User opens Video Guide
    Then Verify Video Guide page is opened for User
    When User logs out
    Then Verify user is logged out successfully
    And Close the browser
