@products @regression
Feature: Products and Product Details
  As a shopper
  I want to browse and view product details
  So that I can make informed purchasing decisions

  Background:
    Given I launch the browser
    And I navigate to the application
    Then I verify that home page is visible successfully
    When I login with valid credentials
    Then I verify that "Logged in as" username is visible

  @smoke @TC8
  Scenario: Verify All Products and product detail page
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    And the products list is visible
    When I click on "View Product" of first product
    Then I am landed on product detail page
    And I verify product details are visible:
      | detail       |
      | product name |
      | category     |
      | price        |

  @smoke @TC9
  Scenario: Search for a product
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    Then I verify all products related to search are visible

  @regression @TC9-data-driven
  Scenario Outline: Verify specific products exist
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    Then I verify product "<productName>" exists in inventory

    Examples:
      | productName                       |
      | Sauce Labs Backpack               |
      | Sauce Labs Bike Light             |
      | Sauce Labs Bolt T-Shirt           |
      | Sauce Labs Fleece Jacket          |

  @regression @product-details
  Scenario: Verify product details contain correct information
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I click on "View Product" of first product
    Then I am landed on product detail page
    And the product name is not empty
    And the product price contains "$"
    And the product availability is "In Stock"
    And the product condition is "New"

  @regression @product-sort
  Scenario: Sort products by price low to high
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I sort products by "Price (low to high)"
    Then I verify products are sorted by price ascending
