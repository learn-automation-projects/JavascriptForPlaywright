// ============================================================
// Step 4 TASK – Part 3: ⚠️ Trap (jo cheez export hi nahi hui)
// Run: node e3-trap.js
// ============================================================

console.log("(e) file shuru");

import { guestUser } from "./e1-users.js";

console.log("(e)", guestUser);

// ------------------------------------------------------------
// Yaad karo: Step 2 mein CommonJS ke saath
//   const { guestUser } = require("./d1-test-data.js");
// ne koi error nahi diya tha, value `undefined` aayi thi.
//
// (e) Ab ESM mein e1-users.js ne bhi `guestUser` export NAHI kiya hai.
//     Pehle yeh batao (1): error aayega ya `undefined` print hoga? error
//     Pehle yeh batao (2): "(e) file shuru" print hoga ya nahi? (dhyaan do: yeh line import se UPAR hai)
//      nhi hoga kuki import pr hi fail ho jayega

//     Guess: SyntaxError
//     Actual: (error wali line copy karo – `SyntaxError: ...` ya jo bhi aaye) SyntaxError: The requested module './e1-users.js' does not provide an export named 'guestUser'
//     ✅ / ❌:
//     Why (1 line): CJS aur ESM mein yahan kya farak dikha?
//  ESM file chalne se pehle saare imports check karta hai,
//  to missing naam pe SyntaxError aata hai aur koi line nahi chalti.
// ------------------------------------------------------------
