
import { test, expect } from '@playwright/test';
import { WishlistPage } from '../pages/WishlistPage';
import { SearchPage } from '../pages/SearchPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { RegisterPage } from '../pages/RegisterPage';

test.setTimeout(120000);

test('Scenario 5 - Wishlist to Order Confirmation', async ({ page }) => {

    // Dynamic User Details
    const timestamp = Date.now();

    const userData = {
        firstName: 'Test',
        lastName: 'User',
        email: `testuser${timestamp}@gmail.com`,
        password: 'Test@12345'
    };

    console.log('Generated Email:', userData.email);

    // Step 1: Open Website
    console.log('Step 1: Opening website');

    const register = new RegisterPage(page);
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

    // Registration नंतर User automatically logged in

    const search = new SearchPage(page);
    const wishlist = new WishlistPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    // Step 5: Search Product
    console.log('Step 5: Searching product');
    await search.searchProduct('top');

    // Step 6: Click Product
    console.log('Step 6: Clicking the product');
    await search.clickProduct();

    // Step 7: Add to Wishlist
    console.log('Step 7: Clicking wishlist button');
    await wishlist.addToWishlist();

    // Step 8: Open Wishlist
    console.log('Step 8: Opening wishlist');
    await wishlist.openWishlist();

    // Step 9: Change Quantity
    console.log('Step 9: Changing quantity');
    await wishlist.changeQuantity('2');

    // Step 10: Update Wishlist
    console.log('Step 10: Updating wishlist');
    await wishlist.updateWishlist();

    // Step 11: Verify Subtotal
    console.log('Step 11: Verifying subtotal');
    await wishlist.verifySubtotal(2);

    // Step 12: Select Add to Cart Checkbox
    console.log('Step 12: Selecting Add to Cart checkbox');
    await wishlist.selectAddToCartCheckbox();

    // Step 13: Add to Cart
    console.log('Step 13: Clicking Add to Cart');
    await wishlist.clickAddToCart();

    // Step 14: Select Terms Checkbox
    console.log('Step 14: Selecting I Agree checkbox');
    await cart.selectTermsCheckbox();

    // Step 15: Checkout
    console.log('Step 15: Clicking Checkout');
    await cart.clickCheckout();

    // Step 16: Complete Checkout
    console.log('Step 16: Completing Checkout');
    await checkout.completeCheckout();

    // Step 17: Confirm Order
    console.log('Step 17: Confirming Order');
    await checkout.confirmOrder();

    // Step 18: Verify Order Success
    console.log('Step 18: Verifying Order Success');
    await checkout.verifyOrderSuccess();

    console.log('Scenario 5 Completed Successfully!');

});
