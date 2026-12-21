// (a) ⚠️ = instead of ===
const statusCode = 404;
if (statusCode === 500) {
  console.log("Server error");
} else {
  console.log("Not a server error");
}
console.log("statusCode is now:", statusCode);

// (b) ⚠️ 0 is a valid value here
const cartCount = undefined; // API says: cart is empty
if (cartCount === null || cartCount === undefined) {
    console.log("ERROR: cart count missing!");
} else {
    console.log("Cart count: " + cartCount);
}

// (c) ⚠️ Text read from the page
const cartText = "2"; // number shown on the cart icon
if (Number(cartText) > 0) {
  console.log("Cart has items");
} else {
  console.log("Cart is empty");
}

// (d) No ?. → keep this LAST (a crash stops everything after it)
const response = {};
console.log(response.user?.role ?? "No role");
console.log("Will this line print?");