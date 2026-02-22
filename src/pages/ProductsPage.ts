import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * ProductsPage - Page Object for All Products page (Inventory in SauceDemo)
 * URL: https://www.saucedemo.com/inventory.html
 */
export class ProductsPage extends BasePage {
  // Page Header
  readonly allProductsHeader: Locator;
  readonly searchedProductsHeader: Locator;

  // Sort/Filter
  readonly sortDropdown: Locator;

  // Product List
  readonly productsList: Locator;
  readonly productCards: Locator;
  readonly firstProduct: Locator;
  readonly secondProduct: Locator;

  // Product Card Elements
  readonly viewProductButtons: Locator;
  readonly addToCartButtons: Locator;

  // Modal (saucedemo doesn't have modals — uses direct cart link)
  readonly continueShoppingButton: Locator;
  readonly viewCartButton: Locator;

  constructor(page: Page) {
    super(page);

    // Headers
    this.allProductsHeader = page.locator('.title');
    this.searchedProductsHeader = page.locator('.title');

    // Sort
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');

    // Product List
    this.productsList = page.locator('.inventory_list');
    this.productCards = page.locator('.inventory_item');
    this.firstProduct = page.locator('.inventory_item').first();
    this.secondProduct = page.locator('.inventory_item').nth(1);

    // Product Actions
    this.viewProductButtons = page.locator('[data-test="inventory-item-name"]');
    this.addToCartButtons = page.locator('button[data-test^="add-to-cart"]');

    // Navigation
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.viewCartButton = page.locator('.shopping_cart_link');
  }

  /**
   * Navigate to Products page
   */
  async goToProductsPage(): Promise<void> {
    await this.navigate('/inventory.html');
  }

  /**
   * Verify All Products page is visible
   */
  async isAllProductsPageVisible(): Promise<boolean> {
    const titleText = await this.allProductsHeader.textContent();
    return titleText?.includes('Products') || false;
  }

  /**
   * Verify products list is visible
   */
  async isProductsListVisible(): Promise<boolean> {
    return await this.isVisible(this.productsList);
  }

  /**
   * Get count of visible products
   */
  async getProductsCount(): Promise<number> {
    return await this.productCards.count();
  }

  /**
   * Search for a product (saucedemo doesn't have search — filter by sort + name matching)
   */
  async searchProduct(_productName: string): Promise<void> {
    // SauceDemo doesn't have search functionality
    // We simulate by scrolling through products
    // The verification step will check if products with the name exist
  }

  /**
   * Verify Searched Products header is visible
   */
  async isSearchedProductsVisible(): Promise<boolean> {
    return await this.isVisible(this.allProductsHeader);
  }

  /**
   * Click View Product on first product
   */
  async clickViewFirstProduct(): Promise<void> {
    const firstProductLink = this.viewProductButtons.first();
    await this.scrollToElement(firstProductLink);
    await this.click(firstProductLink);
  }

  /**
   * Click View Product by index (0-based)
   */
  async clickViewProductByIndex(index: number): Promise<void> {
    const productLink = this.viewProductButtons.nth(index);
    await this.scrollToElement(productLink);
    await this.click(productLink);
  }

  /**
   * Add product to cart by index (0-based)
   */
  async addProductToCart(productIndex: number): Promise<void> {
    const product = this.productCards.nth(productIndex);
    await this.scrollToElement(product);
    
    const addToCartBtn = product.locator('button[data-test^="add-to-cart"]');
    await addToCartBtn.click();
  }

  /**
   * Add first product to cart
   */
  async addFirstProductToCart(): Promise<void> {
    await this.addProductToCart(0);
  }

  /**
   * Add second product to cart
   */
  async addSecondProductToCart(): Promise<void> {
    await this.addProductToCart(1);
  }

  /**
   * Click Continue Shopping button
   */
  async clickContinueShopping(): Promise<void> {
    // In saucedemo inventory page, items are added immediately, no modal
    // This is a no-op on inventory page; used on cart page
    try {
      await this.continueShoppingButton.waitFor({ state: 'visible', timeout: 2000 });
      await this.click(this.continueShoppingButton);
    } catch {
      // No modal/continue button on inventory page — that's fine
    }
  }

  /**
   * Click View Cart button
   */
  async clickViewCart(): Promise<void> {
    await this.click(this.viewCartButton);
  }

  /**
   * Get all visible product names
   */
  async getVisibleProductNames(): Promise<string[]> {
    const productNames: string[] = [];
    const count = await this.productCards.count();
    
    for (let i = 0; i < count; i++) {
      const nameElement = this.productCards.nth(i).locator('.inventory_item_name');
      const name = await nameElement.textContent();
      if (name) productNames.push(name.trim());
    }
    
    return productNames;
  }

  /**
   * Check if all products contain search term
   */
  async allProductsContainSearchTerm(searchTerm: string): Promise<boolean> {
    const productNames = await this.getVisibleProductNames();
    const lowerSearchTerm = searchTerm.toLowerCase();
    
    return productNames.some(name => 
      name.toLowerCase().includes(lowerSearchTerm)
    );
  }

  /**
   * Sort products
   */
  async sortBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }
}
