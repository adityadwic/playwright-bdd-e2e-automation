import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../src/support/world';
import { logger } from '../../src/utils/logger';

const log = logger.child('CartSteps');

/**
 * Cart Step Definitions
 * Step definitions for Shopping Cart functionality
 * Target: https://www.saucedemo.com
 */

// ==================== WHEN Steps ====================

When('I hover over first product and click "Add to cart"', async function (this: CustomWorld) {
  await this.productsPage.addFirstProductToCart();
  
  // Store product info
  if (!this.testData.addedProducts) {
    this.testData.addedProducts = [];
  }
  this.testData.addedProducts.push('first');
  
  log.step('Added first product to cart');
});

When('I hover over second product and click "Add to cart"', async function (this: CustomWorld) {
  await this.productsPage.addSecondProductToCart();
  
  if (!this.testData.addedProducts) {
    this.testData.addedProducts = [];
  }
  this.testData.addedProducts.push('second');
  
  log.step('Added second product to cart');
});

When('I navigate to cart page', async function (this: CustomWorld) {
  await this.cartPage.goToCart();
  log.step('Navigated to cart page');
});

When('I navigate to cart page directly', async function (this: CustomWorld) {
  await this.cartPage.goToCart();
  log.step('Navigated directly to cart page');
});

When('I set quantity to {int}', async function (this: CustomWorld, quantity: number) {
  await this.productDetailPage.setQuantity(quantity);
  log.step(`Set quantity to: ${quantity}`);
});

When('I add the product to cart from detail page', async function (this: CustomWorld) {
  await this.productDetailPage.addToCart();
  log.step('Added product from detail page');
});

When('I remove the first product from cart', async function (this: CustomWorld) {
  await this.cartPage.removeItem(0);
  log.step('Removed first product from cart');
});

When('I remove product {int} from cart', async function (this: CustomWorld, index: number) {
  await this.cartPage.removeItem(index - 1); // Convert to 0-based
  log.step(`Removed product ${index} from cart`);
});

When('I clear the cart', async function (this: CustomWorld) {
  await this.cartPage.clearCart();
  log.step('Cleared entire cart');
});

When('I proceed to checkout', async function (this: CustomWorld) {
  await this.cartPage.proceedToCheckout();
  log.step('Proceeded to checkout');
});

// ==================== THEN Steps ====================

Then('I verify both products are added to Cart', async function (this: CustomWorld) {
  const itemCount = await this.cartPage.getCartItemCount();
  expect(itemCount).toBe(2);
  log.pass('Both products are in cart');
});

Then('I verify the cart contains {int} product(s)', async function (this: CustomWorld, expectedCount: number) {
  const itemCount = await this.cartPage.getCartItemCount();
  expect(itemCount).toBe(expectedCount);
  log.pass(`Cart contains ${itemCount} product(s)`);
});

Then('I verify the prices, quantity and total price are correct', async function (this: CustomWorld) {
  const isCorrect = await this.cartPage.verifyPriceCalculations();
  expect(isCorrect).toBeTruthy();
  
  const items = await this.cartPage.getAllCartItems();
  for (const item of items) {
    log.pass(`${item.name}: ${item.price} x ${item.quantity} = ${item.total}`);
  }
});

Then('I verify the product quantity is {int}', async function (this: CustomWorld, expectedQuantity: number) {
  const items = await this.cartPage.getAllCartItems();
  expect(items.length).toBeGreaterThan(0);
  
  const firstItem = items[0];
  expect(parseInt(firstItem.quantity)).toBe(expectedQuantity);
  log.pass(`Product quantity is ${expectedQuantity}`);
});

Then('I verify the cart is empty', async function (this: CustomWorld) {
  // Wait a moment for cart to update
  await this.page.waitForTimeout(500);
  
  const isEmpty = await this.cartPage.isCartEmpty();
  expect(isEmpty).toBeTruthy();
  log.pass('Cart is empty');
});

Then('I verify product {string} is in the cart', async function (this: CustomWorld, productName: string) {
  const isInCart = await this.cartPage.isProductInCart(productName);
  expect(isInCart).toBeTruthy();
  log.pass(`Product "${productName}" is in cart`);
});

Then('I can see cart item details:', async function (this: CustomWorld, dataTable: DataTable) {
  const expectedDetails = dataTable.hashes()[0];
  const items = await this.cartPage.getAllCartItems();
  
  expect(items.length).toBeGreaterThan(0);
  
  const firstItem = items[0];
  
  if (expectedDetails.name) {
    expect(firstItem.name.toLowerCase()).toContain(expectedDetails.name.toLowerCase());
  }
  if (expectedDetails.quantity) {
    expect(firstItem.quantity).toBe(expectedDetails.quantity);
  }
  
  log.pass('Cart item details verified');
});
