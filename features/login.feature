Feature: Login functionality

  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I login with username "tomsmith" and password "SuperSecretPassword!"
    Then I should be logged in successfully

  Scenario: Login fails with invalid password
    Given I am on the login page
    When I login with username "tomsmith" and password "wrongPassword"
    Then I should see an error message
