// ============================================================
// Step 5 TASK – Part 4: ⚠️ Trap 2   Run: node d4-trap-no-braces.js
// ============================================================

import CART_TITLE from "./d1-cart-page.js";

console.log("(f)", CART_TITLE);

// ------------------------------------------------------------
// (f) Developer ko "My Cart" chahiye tha, par usne `{ }` lagana bhool gaya.

//     Pehle yeh batao: error aayega ya nahi? (haan / nahi): nahi
//     Agar error nahi, to (f) ki EXACT value kya print hogi? (jaise print hoti hai waise likho)
    // (f) { url: '/cart', add: [Function: add] }
//     Guess: (f) { url: '/cart', add: [Function: add] }
//     Actual: (f) { url: '/cart', add: [Function: add] }
//     ✅ / ❌: ✅ 
//     Why (1 line): yeh value kyun aayi? 
//     Bina { } = hamesha default lao. Bas.
//     CART_TITLE yahan sirf aapka rakha hua naam (label) hai. 
// Iska named export CART_TITLE se koi rishta nahi hai. 
// Aap import xyz from ... likhte to bhi wahi object aata (demo c1 jaisa).

//     Fix (sirf likho, file mat badlo): sahi import line kya honi chahiye?
// import { CART_TITLE } from "./d1-cart-page.js";
// ------------------------------------------------------------
