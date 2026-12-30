
import { Page, Locator } from '@playwright/test';

export class ProductsPage {
    readonly page: Page;
    readonly productNames: Locator;
    readonly productPrices: Locator;
    readonly sortDropdown: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productNames = page.locator('[data-test="inventory-item-name"]');
        this.productPrices = page.locator('[data-test="inventory-item-price"]');
        this.sortDropdown = page.locator('[data-test="product-sort-container"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    }

    async sortByPriceLowToHigh() {
        await this.sortDropdown.selectOption('lohi');
    }

    async addProductToCart(productName: string) {
        const product = this.page
            .locator('[data-test="inventory-item"]')
            .filter({ hasText: productName });

        await product.getByRole('button', { name: 'Add to cart' }).click();
    }
}
