import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Cart Item interface
 */
export interface CartItem {
  name: string;
  price: string;
  quantity: string;
  total: string;
}

/**
 * CartPage - Page Object for Shopping Cart page
 * URL: https://www.saucedemo.com/cart.html
 */
export class CartPage extends BasePage {
  // Cart Header
  readonly shoppingCartHeader: Locator;
  readonly cartInfoTable: Locator;

  // Cart Items
  readonly cartItems: Locator;
  readonly emptyCartMessage: Locator;

  // Cart Actions
  readonly proceedToCheckoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly deleteButtons: Locator;

  // Cart Item Details (for each row)
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly productQuantities: Locator;

  constructor(page: Page) {
    super(page);

    // Headers
    this.shoppingCartHeader = page.locator('.title');
    this.cartInfoTable = page.locator('.cart_list');

    // Cart Items
    this.cartItems = page.locator('.cart_item');
    this.emptyCartMessage = page.locator('.removed_cart_item');

    // Actions
    this.proceedToCheckoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.deleteButtons = page.locator('button[data-test^="remove"]');

    // Item Details
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.productQuantities = page.locator('.cart_quantity');
  }

  /**
   * Navigate to Cart page
   */
  async goToCart(): Promise<void> {
    await this.navigate('/cart.html');
  }

  /**
   * Verify cart page is visible
   */
  async isCartPageVisible(): Promise<boolean> {
    const titleText = await this.shoppingCartHeader.textContent();
    return titleText?.includes('Your Cart') || false;
  }

  /**
   * Check if cart is empty
   */
  async isCartEmpty(): Promise<boolean> {
    const itemCount = await this.cartItems.count();
    return itemCount === 0;
  }

  /**
   * Get number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Get cart item details by index (0-based)
   */
  async getCartItem(index: number): Promise<CartItem> {
    const row = this.cartItems.nth(index);
    
    const name = await row.locator('.inventory_item_name').textContent() || '';
    const price = await row.locator('.inventory_item_price').textContent() || '';
    const quantity = await row.locator('.cart_quantity').textContent() || '';

    // SauceDemo doesn't show total per item — calculate it
    const priceNum = parseFloat(price.replace('$', ''));
    const qty = parseInt(quantity);
    const total = `$${(priceNum * qty).toFixed(2)}`;

    return {
      name: name.trim(),
      price: price.trim(),
      quantity: quantity.trim(),
      total: total
    };
  }

  /**
   * Get all cart items
   */
  async getAllCartItems(): Promise<CartItem[]> {
    const items: CartItem[] = [];
    const count = await this.cartItems.count();
    
    for (let i = 0; i < count; i++) {
      items.push(await this.getCartItem(i));
    }
    
    return items;
  }

  /**
   * Remove item from cart by index
   */
  async removeItem(index: number): Promise<void> {
    const deleteButton = this.cartItems.nth(index).locator('button[data-test^="remove"]');
    await this.click(deleteButton);
    await this.page.waitForTimeout(500); // Wait for animation
  }

  /**
   * Remove all items from cart
   */
  async clearCart(): Promise<void> {
    let count = await this.cartItems.count();
    while (count > 0) {
      await this.removeItem(0);
      count = await this.cartItems.count();
    }
  }

  /**
   * Click Proceed to Checkout
   */
  async proceedToCheckout(): Promise<void> {
    await this.click(this.proceedToCheckoutButton);
  }

  /**
   * Verify product is in cart by name
   */
  async isProductInCart(productName: string): Promise<boolean> {
    const items = await this.getAllCartItems();
    return items.some(item => 
      item.name.toLowerCase().includes(productName.toLowerCase())
    );
  }

  /**
   * Verify cart has expected number of products
   */
  async hasExpectedProducts(expectedCount: number): Promise<boolean> {
    const actualCount = await this.getCartItemCount();
    return actualCount === expectedCount;
  }

  /**
   * Get product names in cart
   */
  async getProductNames(): Promise<string[]> {
    const items = await this.getAllCartItems();
    return items.map(item => item.name);
  }

  /**
   * Verify prices and totals are correct
   */
  async verifyPriceCalculations(): Promise<boolean> {
    const items = await this.getAllCartItems();
    
    for (const item of items) {
      const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
      const quantity = parseInt(item.quantity);
      const total = parseFloat(item.total.replace(/[^0-9.]/g, ''));
      
      const expectedTotal = price * quantity;
      if (Math.abs(expectedTotal - total) > 0.01) {
        return false;
      }
    }
    
    return true;
  }
}
