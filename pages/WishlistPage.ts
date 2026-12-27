import { Page, expect } from '@playwright/test';

export class WishlistPage {

constructor(private page: Page) {}

async addToWishlist() {
    await this.page.getByRole('button', {
        name: 'Add to wishlist'
    }).click();
}

async openWishlist() {
    await this.page.getByRole('link', {
        name: 'Wishlist',
        exact: true
    }).click();
}

async changeQuantity(qty: string) {
    await this.page.locator('.qty-input').fill(qty);
}

async updateWishlist() {
    await this.page.getByRole('button', {
        name: 'Update wishlist'
    }).click();
}

async verifySubtotal(qty: number) {
    const row = this.page.locator('.cart-item-row').first();

    const priceText = await row.locator('.product-unit-price').innerText();
    const subtotalText = await row.locator('.product-subtotal').innerText();

    const price = Number(priceText.replace(/[^0-9.]/g, ''));
    const subtotal = Number(subtotalText.replace(/[^0-9.]/g, ''));

    expect(subtotal).toBeCloseTo(price * qty, 2);
}

async selectAddToCartCheckbox() {
    await this.page.locator('input[name="addtocart"]').check();
}

async clickAddToCart() {
    await this.page.getByRole('button', {
        name: 'Add to cart'
    }).click();
}


}