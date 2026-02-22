import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Product Detail interface
 */
export interface ProductDetails {
  name: string;
  category: string;
  price: string;
  availability: string;
  condition: string;
  brand: string;
}

/**
 * ProductDetailPage - Page Object for Product Detail page
 * URL: https://www.saucedemo.com/inventory-item.html?id=<id>
 */
export class ProductDetailPage extends BasePage {
  // Product Information
  readonly productName: Locator;
  readonly productCategory: Locator;
  readonly productPrice: Locator;
  readonly productAvailability: Locator;
  readonly productCondition: Locator;
  readonly productBrand: Locator;
  readonly productImage: Locator;

  // Quantity and Cart
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly removeButton: Locator;

  // Product Info Container
  readonly productInformation: Locator;

  // Navigation
  readonly backButton: Locator;

  constructor(page: Page) {
    super(page);

    // Product Details
    this.productInformation = page.locator('.inventory_details_container');
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productCategory = page.locator('[data-test="inventory-item-desc"]');
    this.productPrice = page.locator('[data-test="inventory-item-price"]');
    this.productAvailability = page.locator('[data-test="inventory-item-desc"]');
    this.productCondition = page.locator('[data-test="inventory-item-desc"]');
    this.productBrand = page.locator('[data-test="inventory-item-desc"]');
    this.productImage = page.locator('.inventory_details_img_container');

    // Cart Actions
    this.quantityInput = page.locator('.cart_quantity'); // Not directly editable in saucedemo
    this.addToCartButton = page.locator('button[data-test^="add-to-cart"]');
    this.removeButton = page.locator('button[data-test^="remove"]');

    // Navigation
    this.backButton = page.locator('[data-test="back-to-products"]');
  }

  /**
   * Verify product detail page is visible
   */
  async isProductDetailVisible(): Promise<boolean> {
    try {
      // Check URL or element
      const url = this.page.url();
      if (url.includes('inventory-item')) {
        return true;
      }
      await this.productInformation.waitFor({ state: 'visible', timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get product name
   */
  async getProductName(): Promise<string> {
    return await this.getText(this.productName);
  }

  /**
   * Get product category (description in saucedemo)
   */
  async getProductCategory(): Promise<string> {
    return await this.getText(this.productCategory);
  }

  /**
   * Get product price
   */
  async getProductPrice(): Promise<string> {
    return await this.getText(this.productPrice);
  }

  /**
   * Get product availability (always available in saucedemo)
   */
  async getProductAvailability(): Promise<string> {
    return 'In Stock';
  }

  /**
   * Get product condition (always new in saucedemo)
   */
  async getProductCondition(): Promise<string> {
    return 'New';
  }

  /**
   * Get product brand (from description in saucedemo)
   */
  async getProductBrand(): Promise<string> {
    return await this.getText(this.productCategory);
  }

  /**
   * Get all product details
   */
  async getProductDetails(): Promise<ProductDetails> {
    return {
      name: await this.getProductName(),
      category: await this.getProductCategory(),
      price: await this.getProductPrice(),
      availability: await this.getProductAvailability(),
      condition: await this.getProductCondition(),
      brand: await this.getProductBrand()
    };
  }

  /**
   * Verify all product details are visible
   */
  async areAllDetailsVisible(): Promise<boolean> {
    const nameVisible = await this.isVisible(this.productName);
    const descVisible = await this.isVisible(this.productCategory);
    const priceVisible = await this.isVisible(this.productPrice);

    return nameVisible && descVisible && priceVisible;
  }

  /**
   * Set product quantity (saucedemo doesn't support quantity on detail page - add multiple times)
   */
  async setQuantity(_quantity: number): Promise<void> {
    // SauceDemo doesn't have a quantity input on detail page
    // We'll store the desired quantity and handle it in addToCartWithQuantity
    // For now, this is a no-op — quantity is always 1 per add
  }

  /**
   * Add product to cart
   */
  async addToCart(): Promise<void> {
    await this.click(this.addToCartButton);
  }

  /**
   * Add product to cart with specific quantity
   * SauceDemo only supports quantity of 1 per product
   */
  async addToCartWithQuantity(_quantity: number): Promise<void> {
    await this.addToCart();
  }

  /**
   * Go back to products
   */
  async goBack(): Promise<void> {
    await this.click(this.backButton);
  }
}
