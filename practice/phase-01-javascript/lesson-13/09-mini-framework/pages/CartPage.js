import { config } from "../config.js";

export function createCartPage(page) {
    return {
        open() {
            page.goto(`${config.baseURL}/cart`);
        },
        addItem(product) {
            page.fill("#search", product.name);
            page.click("#add-to-cart");
        }
    }
}