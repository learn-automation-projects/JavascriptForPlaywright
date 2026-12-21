// Q5 Page Object – is file ko MAT badlo
export function createCheckoutPage(page) {
  return {
    open() {
      page.goto("https://staging.shop.com/checkout");
    },
    placeOrder(order) {
      page.fill("#address", order.address);
      page.click("#place-order");
    },
  };
}
