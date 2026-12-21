// (A) Nested style
function checkoutNested(user) {
  if (user) {
    if (user.isActive) {
      if (user.cartCount > 0) {
        console.log("Go to payment");
      } else {
        console.log("Cart is empty");
      }
    } else {
      console.log("User is blocked");
    }
  } else {
    console.log("Please log in");
  }
}

// (B) Guard style: same rules, flat
function checkoutGuard(user) {
  if (!user) {
    console.log("Please log in");
    return; // stop here
  }
  if (!user.isActive) {
    console.log("User is blocked");
    return;
  }
  if (user.cartCount === 0) {
    console.log("Cart is empty");
    return;
  }
  console.log("Go to payment");
}

console.log("--- (a) ---");
checkoutNested(null); //Please log in
checkoutGuard(null);  //Please log in

console.log("--- (b) ---");
checkoutGuard({ isActive: false, cartCount: 2 });

console.log("--- (c) ---");
checkoutGuard({ isActive: true, cartCount: 0 });
checkoutGuard({ isActive: true, cartCount: 3 });