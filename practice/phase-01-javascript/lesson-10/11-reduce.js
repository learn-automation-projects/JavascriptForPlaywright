// Lesson 1.10 - Step 11: reduce (poori list → EK value)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

// ---------- (a) Trace karo (har round ki VALUE likho) ----------
const loadTimes = [300, 200, 500, 100];

const totalTime = loadTimes.reduce((acc, t) => acc + t, 0);
console.log("Total time:", totalTime);

// (a) Pehle table bharo. Har round mein acc ki value (round SHURU hone pe), t ki value,
//     aur callback kya return karega. Pehla round bhara hua hai.
//
//     round | acc (shuru mein) | t   | return (acc + t)
//     0     | 0                | 300 | 300
//     1     | 300              | 200 | 500
//     2     | 500              | 500 | 1000
//     3     | 1000             | 100 | 1100
//
//   Guess (output line): Total time: 1100
//   Actual: Total time: 1100
//   ✅ / ❌ : ✅ 


// ---------- (b) Kaam: khud likho (cart total vs page ka total) ----------
const cart = [
  { name: "Mouse",    price: 500,  qty: 2 },
  { name: "Keyboard", price: 1200, qty: 1 },
  { name: "Cable",    price: 150,  qty: 3 },
];
const displayedTotal = 2650;   // socho: yeh page pe dikha "Total" hai

// Kaam: cart.reduce(...) se cartTotal nikaalo. Har item ka hissa = price * qty.
//   Initial value 0 dena mat bhoolna. Result const cartTotal mein rakho.
// Neeche ki 2 lines mat badlo, apni const cartTotal wali line unke UPAR likho.

// YOUR CODE (const cartTotal = ...):

const cartTotal = cart.reduce((acc, c) => acc + c.price * c.qty, 0);

console.log("Cart total:", cartTotal);
console.log("Matches page total?", cartTotal === displayedTotal);

//   Trace (har round ki value): round 0 → acc = 0, item = Mouse, return = 1000 (0 + 500 * 2)
//                               round 1 → acc = 1000, item = Keyboard, return = 2200 (1000 + 1200 * 1)
//                               round 2 → acc = 2200, item = Cable, return = 2650 (2200 + 150 * 3)
//   Guess (2 lines):
// Cart total: 2650
// Matches page total? true
//   Actual:
// Cart total: 2650
// Matches page total? true
//   ✅ / ❌ : ✅ 


// ===================== ⚠️ TRAP: neeche hi rehne do (crash hoga) =====================
// (c) Cart khaali hai (user ne kuch add nahi kiya), aur reduce mein initial value (0) BHOOL gaye.
const emptyCart = [];
const emptyTotal = emptyCart.reduce((acc, item) => acc + item.price * item.qty, 0);
console.log("Empty total:", emptyTotal);
//   Guess (chalega ya error? error ho toh naam + message): TypeError
//   Actual (exact copy): TypeError: Reduce of empty array with no initial value
//   ✅ / ❌ : ❌ 
//   Why (1 line, apne shabdon mein):
//   Answer: JS ke pass acc value nhi hai iss liye TypeError message
//
//   Fix: upar wali const emptyTotal line ko hi edit karo: callback ke baad , 0 jodo.
//   Fix ke baad Actual (output line copy karo): Empty total: 0
