// Lesson 1.10 - Step 5: slice (copy) vs splice (original ko kaatna) + concat/spread preview
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

const tests = ["login", "search", "cart", "checkout", "logout"];
//   index:         0         1        2        3           4

// ---------- (a) slice(start, end): photocopy ----------
const middle = tests.slice(1, 3);
console.log(middle); 
console.log(tests);

// (a) Dono lines ka output kya aayega?
//     Yaad rakho: slice mein END index wala item copy mein NAHI aata.
//   Guess:
// [ 'search', 'cart' ]
// [ 'login', 'search', 'cart', 'checkout', 'logout' ]
//   Actual:
// [ 'search', 'cart' ]
// [ 'login', 'search', 'cart', 'checkout', 'logout' ]
//   ✅ / ❌ :  ✅ 


// ---------- (b) slice(-2) aur slice() ----------
console.log(tests.slice(-2)); // [ 'checkout', 'logout' ]
const backup = tests.slice(); 
console.log(backup); // [ 'login', 'search', 'cart', 'checkout', 'logout' ]

// (b) Dono lines ka output kya aayega?
//     slice(-2) = peeche se 2 items. slice() (khaali) = poori array ki copy.
//   Guess:
// [ 'checkout', 'logout' ]
// [ 'login', 'search', 'cart', 'checkout', 'logout' ]
//   Actual:
// [ 'checkout', 'logout' ]
// [ 'login', 'search', 'cart', 'checkout', 'logout' ]
//   ✅ / ❌ :  ✅ 


// ---------- (c) splice(start, kitne): original ko kaato ----------
const removed = tests.splice(1, 2);
console.log(removed); // [ 'search', 'cart' ]
console.log(tests); // [ 'login', 'checkout', 'logout' ]
console.log(backup); // [ 'login', 'search', 'cart', 'checkout', 'logout' ]

// (c) Teeno lines ka output kya aayega?
//     splice(1, 2) = index 1 se shuru karke 2 items KAAT do (original se).
//     Pehle trace likho:
//     splice se pehle tests = ?
//     splice ke baad  tests = ?
//     backup (jo (b) mein slice() se bana tha) badla ya nahi?
//   Trace:

// splice se pehle tests:
// ["login", "search", "cart", "checkout", "logout"]

// splice ke baad tests:
// ["login", "checkout", "logout"]

// removed:
// ["search", "cart"]

// backup badla ya nahi?
// Nahi, backup same raha.

//   Guess:
// [ 'search', 'cart' ]
// [ 'login', 'checkout', 'logout' ]
// [ 'login', 'search', 'cart', 'checkout', 'logout' ]
//   Actual:
// [ 'search', 'cart' ]
// [ 'login', 'checkout', 'logout' ]
// [ 'login', 'search', 'cart', 'checkout', 'logout' ]
//   ✅ / ❌ :  ✅ 
//   Why (1 line): tests badal gaya, par backup kyun nahi badla?
//   Answer: backup copy thi original array ki jab vo pura tha but aapne original array me splice kiya hai
// to backup wala update nhi hoga only original wala hoga  


// ---------- (d) Do arrays jodna: concat aur spread (...) ----------
// Original arrays change honge?
// Nahi! concat() original arrays ko modify nahi karta. Ye ek new array return karta hai.

const smoke = ["login", "logout"];
const regression = ["cart", "payment"];

console.log(smoke.concat(regression)); // [ 'login', 'logout', 'cart', 'payment' ]
console.log([...smoke, ...regression]); // [ 'login', 'logout', 'cart', 'payment' ]
console.log(smoke); // [ 'login', 'logout' ]

// (d) Teeno lines ka output kya aayega? Kya smoke badla?
//   Guess:
// [ 'login', 'logout', 'cart', 'payment' ]
// [ 'login', 'logout', 'cart', 'payment' ]
// [ 'login', 'logout' ]
//   Actual:
// [ 'login', 'logout', 'cart', 'payment' ]
// [ 'login', 'logout', 'cart', 'payment' ]
// [ 'login', 'logout' ]
//   ✅ / ❌ :  ✅ 
