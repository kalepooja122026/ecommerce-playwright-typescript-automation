
import { Page, Locator } from '@playwright/test';

export class RegisterPage {

    readonly page: Page;
    readonly registerLink: Locator;
    readonly genderFemale: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly email: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly registerButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.registerLink = page.locator('.ico-register');
        this.genderFemale = page.locator('#gender-female');
        this.firstName = page.locator('#FirstName');
        this.lastName = page.locator('#LastName');
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.confirmPassword = page.locator('#ConfirmPassword');
        this.registerButton = page.locator('#register-button');
        this.successMessage = page.locator('.result');
    }

    async openWebsite() {
        await this.page.goto('https://demowebshop.tricentis.com/');
    }

    async clickRegister() {
        await this.registerLink.click();
    }

    async registerUser(
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ) {

        await this.genderFemale.check();
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.email.fill(email);
        await this.password.fill(password);
        await this.confirmPassword.fill(password);

        await this.registerButton.click();
    }

    async verifyRegistration() {
        await this.successMessage.waitFor({
            state: 'visible'
        });
    }
}
