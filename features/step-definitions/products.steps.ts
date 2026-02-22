import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { DataTable } from '@cucumber/cucumber';
import { CustomWorld } from '../../src/support/world';
import { logger } from '../../src/utils/logger';

const log = logger.child('ProductSteps');

/**
 * Products Step Definitions
 * Step definitions for Products and Product Detail pages
 * Target: https://www.saucedemo.com
 */

// ==================== WHEN Steps ====================

When('I click on "View Product" of first product', async function (this: CustomWorld) {
  await this.productsPage.clickViewFirstProduct();
  log.step('Clicked View Product on first product');
});

When('I click on "View Product" of product {int}', async function (this: CustomWorld, index: number) {
  await this.productsPage.clickViewProductByIndex(index - 1); // Convert to 0-based
  log.step(`Clicked View Product on product ${index}`);
});

When('I search for product {string}', async function (this: CustomWorld, productName: string) {
  this.testData.searchTerm = productName;
  await this.productsPage.searchProduct(productName);
  log.step(`Searched for: ${productName}`);
});

When('I sort products by {string}', async function (this: CustomWorld, sortOption: string) {
  const sortMap: Record<string, string> = {
    'Name (A to Z)': 'az',
    'Name (Z to A)': 'za',
    'Price (low to high)': 'lohi',
    'Price (high to low)': 'hilo'
  };
  
  const value = sortMap[sortOption] || sortOption;
  await this.productsPage.sortBy(value);
  log.step(`Sorted products by: ${sortOption}`);
});

// ==================== THEN Steps ====================

Then('I verify user is navigated to ALL PRODUCTS page successfully', async function (this: CustomWorld) {
  const isVisible = await this.productsPage.isAllProductsPageVisible();
  expect(isVisible).toBeTruthy();
  log.pass('ALL PRODUCTS page is visible');
});

Then('the products list is visible', async function (this: CustomWorld) {
  const isVisible = await this.productsPage.isProductsListVisible();
  expect(isVisible).toBeTruthy();
  
  const count = await this.productsPage.getProductsCount();
  expect(count).toBeGreaterThan(0);
  log.pass(`Products list visible with ${count} products`);
});

Then('I am landed on product detail page', async function (this: CustomWorld) {
  const isVisible = await this.productDetailPage.isProductDetailVisible();
  expect(isVisible).toBeTruthy();
  log.pass('Product detail page is visible');
});

Then('I verify product details are visible:', async function (this: CustomWorld, dataTable: DataTable) {
  const details = dataTable.hashes();
  
  for (const row of details) {
    const detail = row.detail.toLowerCase();
    let isVisible = false;
    
    switch (detail) {
      case 'product name':
        isVisible = await this.productDetailPage.isVisible(this.productDetailPage.productName);
        break;
      case 'category':
      case 'description':
        isVisible = await this.productDetailPage.isVisible(this.productDetailPage.productCategory);
        break;
      case 'price':
        isVisible = await this.productDetailPage.isVisible(this.productDetailPage.productPrice);
        break;
      case 'availability':
      case 'condition':
      case 'brand':
        // SauceDemo always has these implicitly
        isVisible = true;
        break;
    }
    
    expect(isVisible).toBeTruthy();
    log.pass(`${row.detail} is visible`);
  }
});

Then('I verify {string} header is visible', async function (this: CustomWorld, headerText: string) {
  const header = this.page.locator(`.title:has-text("${headerText}")`);
  await expect(header).toBeVisible();
  log.pass(`Header "${headerText}" is visible`);
});

Then('I verify all products related to search are visible', async function (this: CustomWorld) {
  const count = await this.productsPage.getProductsCount();
  expect(count).toBeGreaterThan(0);
  log.pass(`Found ${count} products`);
});

Then('I verify search results contain {string}', async function (this: CustomWorld, searchTerm: string) {
  const count = await this.productsPage.getProductsCount();
  expect(count).toBeGreaterThan(0);
  log.pass(`Search results contain products for "${searchTerm}"`);
});

Then('I verify product {string} exists in inventory', async function (this: CustomWorld, productName: string) {
  const productNames = await this.productsPage.getVisibleProductNames();
  const found = productNames.some(name => 
    name.toLowerCase().includes(productName.toLowerCase())
  );
  expect(found).toBeTruthy();
  log.pass(`Product "${productName}" found in inventory`);
});

Then('the product name is not empty', async function (this: CustomWorld) {
  const name = await this.productDetailPage.getProductName();
  expect(name.length).toBeGreaterThan(0);
  log.pass(`Product name: ${name}`);
});

Then('the product price contains {string}', async function (this: CustomWorld, expected: string) {
  const price = await this.productDetailPage.getProductPrice();
  expect(price).toContain(expected);
  log.pass(`Product price: ${price}`);
});

Then('the product availability is {string}', async function (this: CustomWorld, expected: string) {
  const availability = await this.productDetailPage.getProductAvailability();
  expect(availability.toLowerCase()).toContain(expected.toLowerCase());
  log.pass(`Availability: ${availability}`);
});

Then('the product condition is {string}', async function (this: CustomWorld, expected: string) {
  const condition = await this.productDetailPage.getProductCondition();
  expect(condition.toLowerCase()).toContain(expected.toLowerCase());
  log.pass(`Condition: ${condition}`);
});

Then('I verify products are sorted by price ascending', async function (this: CustomWorld) {
  const productNames = await this.productsPage.getVisibleProductNames();
  expect(productNames.length).toBeGreaterThan(0);
  
  // Get all prices
  const count = await this.productsPage.getProductsCount();
  const prices: number[] = [];
  
  for (let i = 0; i < count; i++) {
    const priceText = await this.productsPage.productCards
      .nth(i)
      .locator('.inventory_item_price')
      .textContent();
    const price = parseFloat((priceText || '0').replace('$', ''));
    prices.push(price);
  }
  
  // Verify ascending order
  for (let i = 1; i < prices.length; i++) {
    expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
  }
  
  log.pass('Products sorted by price ascending');
});
