Feature: ParaBank Sign Up and Login

  Scenario: User should successfully register and login
    Given user launches the ParaBank application
    When user registers a new account
    And user logs in with created credentials
    Then user should see account overview page
    And print the account balance