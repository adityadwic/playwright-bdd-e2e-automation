@login @authentication @regression
Feature: User Login
  As a user
  I want to login to Sauce Demo
  So that I can access the inventory and shop

  Background:
    Given I launch the browser
    And I navigate to the application
    Then I verify that home page is visible successfully

  @smoke @TC2 @positive
  Scenario: Login with correct credentials
    When I click on "Signup / Login" button
    Then I verify "Login to your account" is visible
    When I enter valid email and password
    And I click "Login" button
    Then I verify that "Logged in as" username is visible
    When I click on "Logout" button
    Then I verify user is navigated to login page

  @regression @TC3 @negative
  Scenario: Login with incorrect email and password
    When I click on "Signup / Login" button
    Then I verify "Login to your account" is visible
    When I enter invalid email "invalid_user" and password "wrong_password"
    And I click "Login" button
    Then I verify login error message is visible

  @regression @TC4 @positive
  Scenario: Logout after login
    When I click on "Signup / Login" button
    Then I verify "Login to your account" is visible
    When I enter valid email and password
    And I click "Login" button
    Then I verify that "Logged in as" username is visible
    When I click on "Logout" button
    Then I verify user is navigated to login page

  @regression @negative @validation
  Scenario Outline: Login with invalid credentials
    When I click on "Signup / Login" button
    Then I verify "Login to your account" is visible
    When I enter invalid email "<username>" and password "<password>"
    And I click "Login" button
    Then I verify login error message is visible

    Examples:
      | username          | password       |
      | invalid_user      | secret_sauce   |
      | standard_user     | wrongpass      |
      | locked_out_user   | secret_sauce   |

  @regression @empty-fields
  Scenario: Login with empty fields
    When I click on "Signup / Login" button
    Then I verify "Login to your account" is visible
    When I click "Login" button without entering credentials
    Then I verify login form shows validation error
