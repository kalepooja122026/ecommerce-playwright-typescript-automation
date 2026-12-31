import { Page } from '@playwright/test';

export class WishlistPage {

    constructor(private page: Page) { }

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

    // Select all products for Cart
    async selectAddToCartCheckbox() {

        const checkboxes = this.page.locator(
            'input[name="addtocart"]'
        );

        const count = await checkboxes.count();

        for (let i = 0; i < count; i++) {
            await checkboxes.nth(i).check();
        }
    }

    async clickAddToCart() {

        await this.page.getByRole('button', {
            name: 'Add to cart'
        }).click();
    }

}
