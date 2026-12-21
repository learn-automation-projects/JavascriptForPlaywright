const isLoggedIn = true;
const hasItemsInCart = false;

console.log(isLoggedIn && hasItemsInCart);   // (a) false
console.log(isLoggedIn || hasItemsInCart);   // (b) true
console.log(!hasItemsInCart);                // (c) true

// Combine with comparison: is count between 1 and 10?
const count = 5;
console.log(count > 0 && count < 10);        // (d) true

// ⚠️ Trap: ! on non-boolean values (think 1.4 falsy list)
console.log(!"");     // (e) true
console.log(!"0");    // (e) false