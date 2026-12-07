@SupervisorFlow
Feature: TTWeb Supervisor Flow

  Scenario: Verify TTWeb supervisor Flow
    Given Supevisor launches TTWeb application
    When Supervisor enters valid username
    And Supervisor enters valid password
    And Supervisor clicks on Login button

    When Supervisor navigates to Home Page
    And Supervisor search and select Team memeber
    And Supervisor selects Start Date
    And Supervisor selects End Date
    And Supervisor clicks Submit button
    Then Verify Punch In Out page is displayed
    And Supervisor downloads Excel report

    When Supervisor navigates to Timecard Report
    And Supervisor search and select Team memeber
    And Supervisor selects Start Date
    And Supervisor selects End Date
    And Supervisor clicks Submit button
    Then Verify Timecard Report is displayed
    And Supervisor downloads Excel report

    When Supervisor navigates to My Card Report
    And Supervisor search and select Team memeber
    And Supervisor selects Start Date
    And Supervisor selects End Date
    And Supervisor clicks Submit button
    Then Verify My Card Report is displayed
    And Supervisor downloads Excel report

    When Supervisor navigates to User Rights
    And Supervisor searches user by name
    And Supervisor clicks on Search button
    Then Verify User Rights details are displayed

    When Supervisor navigates to Reports Page
    And Supervisor search and select Team memeber
    And Supervisor selects Start Date
    And Supervisor selects End Date
    And Supervisor clicks Submit button
    Then Verify Reports page data is displayed
    And Supervisor downloads Excel report

    When Supervisor clicks on User Manual
    Then Verify User Manual page is opened for Supervisor

    When Supervisor clicks on Video Guide
    Then Verify Video Guide page is opened for Supervisor

    When Supervisor clicks Logout
    Then Verify supervisor is logged out successfully
