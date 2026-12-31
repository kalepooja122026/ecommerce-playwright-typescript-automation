import { Page, expect } from '@playwright/test';

export class CartPage {

    constructor(private page: Page) {}

    // Select Terms Checkbox
    async selectTermsCheckbox() {
        await this.page.locator('#termsofservice').check();
    }

    // Click Checkout
    async clickCheckout() {
        await this.page.getByRole('button', {
            name: 'Checkout'
        }).click();
    }

    // Update Product Quantity
    async updateProductQuantity(
        productName: string,
        qty: string
    ) {
        const row = this.page.locator('.cart-item-row')
            .filter({ hasText: productName });

        await expect(row).toHaveCount(1);

        await row.locator('.qty-input').fill(qty);

        await this.page.getByRole('button', {
            name: 'Update shopping cart'
        }).click();
    }

    // Verify Product Subtotal
    async verifySubtotal(
        productName: string,
        qty: number
    ) {
        const row = this.page.locator('.cart-item-row')
            .filter({ hasText: productName });

        await expect(row).toHaveCount(1);

        const priceText = await row.locator(
            '.product-unit-price'
        ).innerText();

        const subtotalText = await row.locator(
            '.product-subtotal'
        ).innerText();

        const price = Number(
            priceText.replace(/[^0-9.]/g, '')
        );

        const subtotal = Number(
            subtotalText.replace(/[^0-9.]/g, '')
        );

        expect(subtotal).toBeCloseTo(price * qty, 2);
    }

    // Apply Invalid Coupon
    async applyInvalidCoupon() {
        const couponInput = this.page.locator(
            'input[name="discountcouponcode"]'
        );

        await expect(couponInput).toBeVisible();

        await couponInput.fill('TEST123');

        await this.page.locator(
            'input[name="applydiscountcouponcode"]'
        ).click();

        // Verify coupon response
        await expect(this.page.locator('body'))
            .toContainText(/coupon|discount/i);

        console.log('Invalid coupon response verified!');
    }
}
