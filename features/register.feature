@checkout @critical @smoke
Feature: Checkout Process
  As a customer
  I want to complete the checkout process on Sauce Demo
  So that I can purchase products

  Background:
    Given I launch the browser
    And I navigate to the application
    Then I verify that home page is visible successfully
    When I login with valid credentials
    Then I verify that "Logged in as" username is visible

  @smoke @positive
  Scenario: Complete checkout with single product
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I hover over first product and click "Add to cart"
    And I click "View Cart" button
    Then I verify the cart contains 1 product
    When I proceed to checkout
    And I fill checkout information with "Test" "User" "12345"
    And I click checkout continue
    Then I verify checkout overview is visible
    When I click finish
    Then I verify order is complete

  @regression @positive @multi-product
  Scenario: Complete checkout with multiple products
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I hover over first product and click "Add to cart"
    And I hover over second product and click "Add to cart"
    And I click "View Cart" button
    Then I verify both products are added to Cart
    When I proceed to checkout
    And I fill checkout information with "Jane" "Smith" "90210"
    And I click checkout continue
    Then I verify checkout overview is visible
    When I click finish
    Then I verify order is complete

  @regression @negative
  Scenario: Checkout with missing information
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I hover over first product and click "Add to cart"
    And I click "View Cart" button
    When I proceed to checkout
    And I click checkout continue without filling info
    Then I verify checkout error message is visible

  @regression @cancel
  Scenario: Cancel checkout and return to products
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I hover over first product and click "Add to cart"
    And I click "View Cart" button
    When I proceed to checkout
    And I cancel checkout
    Then I verify the cart contains 1 product
