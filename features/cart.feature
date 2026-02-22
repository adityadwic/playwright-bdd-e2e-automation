@cart @regression
Feature: Shopping Cart
  As a shopper
  I want to add products to my cart
  So that I can purchase them later

  Background:
    Given I launch the browser
    And I navigate to the application
    Then I verify that home page is visible successfully
    When I login with valid credentials
    Then I verify that "Logged in as" username is visible

  @smoke @TC12
  Scenario: Add multiple products to cart
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I hover over first product and click "Add to cart"
    And I hover over second product and click "Add to cart"
    And I click "View Cart" button
    Then I verify both products are added to Cart
    And I verify the prices, quantity and total price are correct

  @regression @cart-management
  Scenario: Add single product to cart and verify
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I hover over first product and click "Add to cart"
    And I click "View Cart" button
    Then I verify the cart contains 1 product
    And I verify the prices, quantity and total price are correct

  @regression @cart-detail
  Scenario: Add product from detail page
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I click on "View Product" of first product
    Then I am landed on product detail page
    When I add the product to cart from detail page
    And I navigate to cart page
    Then I verify the cart contains 1 product

  @regression @empty-cart
  Scenario: Verify empty cart
    When I navigate to cart page directly
    Then I verify the cart is empty

  @regression @remove-from-cart
  Scenario: Remove product from cart
    When I click on "Products" button
    Then I verify user is navigated to ALL PRODUCTS page successfully
    When I hover over first product and click "Add to cart"
    And I click "View Cart" button
    Then I verify the cart contains 1 product
    When I remove the first product from cart
    Then I verify the cart is empty
