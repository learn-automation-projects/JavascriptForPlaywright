import { test } from '../utils/fake-playwright.js';
import { laptop } from '../test-data/products.js';
import { createCartPage } from '../pages/index.js';

test("user can add laptop to cart", ({ page }) => {
    const cartPage = createCartPage(page);
    cartPage.open();
    cartPage.addItem(laptop);
});

// ▶ TEST: user can add laptop to cart
//   page.goto  → https://staging.shop.com/cart
//   page.fill  → #search = Laptop
//   page.click → #add-to-cart
// ✔ done