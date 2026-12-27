import { Page, expect } from '@playwright/test';

export class LoginPage {

constructor(private page: Page) {}

async login(email: string, password: string) {

    await this.page.getByRole('link', {
        name: 'Log in'
    }).click();

    await this.page.locator('#Email').fill(email);

    await this.page.locator('#Password').fill(password);

    await this.page.getByRole('button', {
        name: 'Log in'
    }).click();
}

async verifyUsername(email: string) {

    await expect(
        this.page.getByRole('link', {
            name: email,
            exact: true
        })
    ).toBeVisible();

}


}