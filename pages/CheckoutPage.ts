import { Page, expect } from '@playwright/test';

export class CheckoutPage {

    constructor(private page: Page) { }

    async fillBillingAddress() {

        const fields: Record<string, string> = {
            '#BillingNewAddress_FirstName': 'Test',
            '#BillingNewAddress_LastName': 'User',
            '#BillingNewAddress_Email': 'testuser@example.com',
            '#BillingNewAddress_City': 'Mumbai',
            '#BillingNewAddress_Address1': 'Hyderabad',
            '#BillingNewAddress_ZipPostalCode': '400028',
            '#BillingNewAddress_PhoneNumber': '7788991122'
        };

        // Select Country India
        const country = this.page.locator('#BillingNewAddress_CountryId');

        if (await country.isVisible()) {
            await country.selectOption({ label: 'India' });
        }

        // Fill Billing Address
        for (const [selector, value] of Object.entries(fields)) {
            const field = this.page.locator(selector);

            if (await field.isVisible()) {
                await field.fill(value);
            }
        }
    }

    async continueStep() {
        const button = this.page.locator(
            'input.button-1:visible[value="Continue"], button:visible:has-text("Continue")'
        ).first();

        await button.click();
    }

    async selectShippingMethod() {
        const option = this.page.locator(
            'input[name="shippingoption"]:visible'
        ).first();

        if (await option.isVisible()) {
            await option.check();
        }
    }

    async selectPaymentMethod() {
        const option = this.page.locator(
            'input[name="paymentmethod"]:visible'
        ).first();

        if (await option.isVisible()) {
            await option.check();
        }
    }

    async completeCheckout() {

        // 1. Billing Address
        await this.fillBillingAddress();
        await this.continueStep();

        // 2. Shipping Address
        await this.continueStep();

        // 3. Shipping Method
        await this.selectShippingMethod();
        await this.continueStep();

        // 4. Payment Method
        await this.selectPaymentMethod();
        await this.continueStep();

        // 5. Payment Information
        await this.continueStep();
    }

    async confirmOrder() {
        await this.page.getByRole('button', {
            name: 'Confirm'
        }).click();
    }

    async verifyOrderSuccess() {
        await expect(
            this.page.getByText(
                'Your order has been successfully processed!'
            )
        ).toBeVisible();
    }
}