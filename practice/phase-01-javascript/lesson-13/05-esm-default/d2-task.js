// ============================================================
// Step 5 TASK – Part 2: cart test
// Folder: lesson-13\05-esm-default   Run: node d2-task.js
// Pehle d1-cart-page.js ke (a) aur (b) karo.
//
// Rule: har import mein `.js` likhna hai, saare imports UPAR (IMPORTS) mein.
// Har sawaal mein: Guess → run → Actual copy → ✅ / ❌
// ✅ lagane se pehle 2 check: (1) Expected/Guess = Actual?  (2) sawaal ne jo form/naam bola tha, wahi use kiya?
// ============================================================

// ----------------- IMPORTS (c), (d) yahan likho -----------------
// (c):
import cart, {CART_TITLE} from './d1-cart-page.js';
// (d):
import * as all from './d1-cart-page.js';
// ------------------------------------------------------------
// (c) Kaam: EK hi import line mein:
//       - default export ko `cart` naam se lo
//       - named `CART_TITLE` bhi lo
//     Phir neeche wali line uncomment karo.
//     Expected output: (c) My Cart Added: Laptop

console.log("(c)", CART_TITLE, cart.add("Laptop"));

//     Actual: (c) My Cart Added: Laptop
//     ✅ / ❌:  ✅ 

// ------------------------------------------------------------
// (d) Kaam: d1-cart-page.js ki saari cheezein `all` naam ke object mein import karo.
//     Phir neeche wali line uncomment karo. (Object.keys = object ki saari keys ka ARRAY – 1.11)
//
//     Pehle yeh batao: `Object.keys(all)` ki EXACT value kya print hogi? (count nahi, poora array likho)
//     Guess: (d) [ 'CART_TITLE', 'default' ]

console.log("(d)", Object.keys(all));

//     Actual: (d) [ 'CART_TITLE', 'default' ]
//     ✅ / ❌:   ✅
//     Why (1 line): `cartPage` naam ki key kyun nahi dikhi? 
//       "Andar ka variable naam (cartPage) file se bahar nahi jaata. 
//        Default counter pe sirf default tag se rakha jaata hai, 
//          isliye keys hain CART_TITLE aur default."
// ------------------------------------------------------------
