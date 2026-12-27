
import { Page, expect } from '@playwright/test';

export class CartPage {

    constructor(private page: Page) {}

    async selectTermsCheckbox() {
        await this.page.locator('#termsofservice').check();
    }

    async clickCheckout() {
        await this.page.getByRole('button', {
            name: 'Checkout'
        }).click();
    }
}




