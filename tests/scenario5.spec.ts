import { test, expect } from '@playwright/test';
import { WishlistPage } from '../pages/WishlistPage';
import { SearchPage } from '../pages/SearchPage';
import { CartPage } from '../pages/CartPage';
import { RegisterPage } from '../pages/RegisterPage';

test.setTimeout(120000);

test('Scenario 5 - Wishlist to Cart Validation', async ({ page }) => {

    // Dynamic User Details
    const timestamp = Date.now();

    const userData = {
        firstName: 'Test',
        lastName: 'User',
        email: `testuser${timestamp}@gmail.com`,
        password: 'Test@12345'
    };

    console.log('Generated Email:', userData.email);

    const register = new RegisterPage(page);
    const search = new SearchPage(page);
    const wishlist = new WishlistPage(page);
    const cart = new CartPage(page);

    // Step 1: Open Website
    console.log('Step 1: Opening website');
    await register.openWebsite();

    // Step 2: Click Register
    console.log('Step 2: Clicking Register');
    await register.clickRegister();

    // Step 3: Register New User
    console.log('Step 3: Registering New User');

    await register.registerUser(
        userData.firstName,
        userData.lastName,
        userData.email,
        userData.password
    );

    // Step 4: Verify Registration
    console.log('Step 4: Verifying Registration');

    await register.verifyRegistration();

    await expect(
        page.locator('a.account[href="/customer/info"]').first()
    ).toHaveText(userData.email);

    console.log('1. User registration is successful!');

    // Step 5: Search Diamond
    console.log('Step 5: Searching Diamond Product');
    await search.searchProduct('diamond');

    // Step 6: Click Diamond
    console.log('Step 6: Clicking Diamond Product');
    await search.clickProduct('Black & White Diamond Heart');

    // Step 7: Add Diamond to Wishlist
    console.log('Step 7: Adding Diamond to Wishlist');
    await wishlist.addToWishlist();

    // Step 8: Search Top
    console.log('Step 8: Searching Top Product');
    await search.searchProduct('top');

    // Step 9: Click Top
    console.log('Step 9: Clicking Top Product');

    await search.clickProduct(
        "50's Rockabilly Polka Dot Top JR Plus Size"
    );

    // Step 10: Add Top to Wishlist
    console.log('Step 10: Adding Top to Wishlist');
    await wishlist.addToWishlist();

    // Step 11: Open Wishlist
    console.log('Step 11: Opening Wishlist');
    await wishlist.openWishlist();

    // Validation 2: Verify Two Products in Wishlist
    await expect(
        page.locator('.wishlist-content .cart tbody tr')
    ).toHaveCount(2);

    console.log('2. 2 products are present in the Wishlist!');

    // Step 12: Select Both Products
    console.log('Step 12: Selecting Both Products');
    await wishlist.selectAddToCartCheckbox();

    // Step 13: Add Both Products to Cart
    console.log('Step 13: Adding Products to Cart');
    await wishlist.clickAddToCart();

    // Validation 3: Verify Products in Cart
    await expect(
        page.locator('.cart tbody tr')
    ).toHaveCount(2);

    console.log('3. Both products are moved successfully to the Cart!');

    // Step 14: Update Diamond Quantity
    console.log('Step 14: Updating Diamond Quantity');

    await cart.updateProductQuantity(
        'Black & White Diamond Heart',
        '2'
    );

    // Step 15: Verify Diamond Subtotal
    console.log('Step 15: Verifying Diamond Subtotal');

    await cart.verifySubtotal(
        'Black & White Diamond Heart',
        2
    );

    console.log('4. Cart subtotal matches the expected calculation!');

    // Step 16: Invalid Coupon Validation
    console.log('Step 16: Invalid Coupon Validation');

    await cart.applyInvalidCoupon();

    console.log('5. Invalid coupon response verified!');

    // Step 17: Logout
    console.log('Step 17: Logging out user');

    await expect(
        page.getByRole('link', {
            name: 'Log out',
            exact: true
        })
    ).toBeVisible();

    await page.getByRole('link', {
        name: 'Log out',
        exact: true
    }).click();

    await expect(
        page.getByRole('link', {
            name: 'Log in',
            exact: true
        })
    ).toBeVisible({ timeout: 10000 });

    console.log('6. User logged out successfully!');

    console.log('Scenario 5 Completed Successfully!');

});
