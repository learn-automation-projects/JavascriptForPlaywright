// ============================================================
// Step 5 TASK – Part 3: ⚠️ Trap 1   Run: node d3-trap-braces.js
// ============================================================

import { cartPage } from "./d1-cart-page.js";

console.log("(e)", cartPage.url);

// ------------------------------------------------------------
// (e) d1 mein andar variable ka naam `cartPage` hi hai. Phir bhi...
//     Pehle yeh batao: error aayega ya `/cart` print hoga? error

//     Agar error, to uska message kya hoga? (pura sentence)
//      The requested module './d1-cart-page.js' does not provide an export named 'cartPage'

//     Guess: SyntaxError
//     Actual: (SyntaxError wali line copy karo) SyntaxError: The requested module './d1-cart-page.js' does not provide an export named 'cartPage'
//     ✅ / ❌:  ✅
//     Why (1 line): kuki default export hai and hmm import me {} use kar rahe hai
// ------------------------------------------------------------
