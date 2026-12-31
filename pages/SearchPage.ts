import { Page, Locator } from '@playwright/test';

export class SearchPage {

    readonly page: Page;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly products: Locator;

    constructor(page: Page) {

        this.page = page;
        this.searchBox = page.locator('#small-searchterms');
        this.searchButton = page.locator('input.button-1.search-box-button');
        this.products = page.locator('.product-item');
    }

    async searchProduct(keyword: string) {

        await this.searchBox.fill(keyword);
        await this.searchButton.click();
    }

    async clickProduct(productName: string) {

        await this.page.getByRole('link', {
            name: productName,
            exact: true
        }).click();
    }

}
