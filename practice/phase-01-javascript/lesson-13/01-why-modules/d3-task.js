// ============================================================
// Step 1 TASK – Modules kyun? (file = department)
// Folder: lesson-13\01-why-modules   Run: node d3-task.js
// Files: d1-api-test.js aur d2-ui-test.js (dono mein `const baseURL` hai)
//
// Har sawaal mein: pehle Guess likho → phir run karo → Actual copy karo → ✅ / ❌
// ✅ lagane se pehle 2 check: (1) Guess = Actual?  (2) sawaal ne jo poocha tha, wahi jawab diya?
// ============================================================

const apiResult = require("./d1-api-test.js");
const uiResult = require("./d2-ui-test.js");

console.log("apiResult:", apiResult);
console.log("Runner done");

// ------------------------------------------------------------
// (a) d1 aur d2 DONO files mein `const baseURL` hai, aur yeh file dono ko chala rahi hai.
//     Pehle yeh batao: error aayega ya nahi? (haan / nahi): nahi
// kuki har file ka apna module scope hota hai. Isliye dono files mein const baseURL hone se naming conflict nahi hota.

//     Poora output kya hoga? (har line exact, order ke saath)
//      first  line 10 execute hogi and uss file me jo hai vo print hoga same for line 11
//      uske baad line 13 me apiResult variable ki value print hogi and then line 14 print 
//     Guess: 
//      API test chala, baseURL = https://api.test.com
//      UI test chala, baseURL = https://ui.test.com
//      apiResult: {}
//      Runner done
//     Actual:
// API test chala, baseURL = https://api.test.com
// UI test chala, baseURL = https://ui.test.com
// apiResult: {}
// Runner done
//     ✅ / ❌:✅ 
//     Why (1 line, apne shabdon mein): error kyun aaya / kyun nahi aaya?
//      nhi aaya kuki const baseURL 2no file me to hai pr scopped unka file tak hi hai iss liye
// ------------------------------------------------------------
// (b) `apiResult` ki EXACT value kya hai? (value likho, jaise print hoti hai)
//     Guess: {} 
//     Actual: (upar wale output se copy karo)  {}
//     ✅ / ❌: ✅ 
//     Why (1 line): yeh value kyun aayi?
//      isliye aaya kyunki d1-api-test.js mein baseURL declare kiya hai, lekin export nahi kiya.
// ------------------------------------------------------------
// (c) ⚠️ Trap: neeche wali LAST line ko uncomment karo (aage ke `//` hatao) aur dobara run karo.
//     Pehle yeh batao: "Runner done" print hoga ya nahi? (haan / nahi): haan
//     Error ka NAAM + MESSAGE kya hoga?: ReferenceError: baseURL is not defined
//     Guess: ReferenceError: baseURL is not defined
//     Actual: (sirf error wali line copy karo) ReferenceError: baseURL is not defined
//     ✅ / ❌:   ✅ 
//     Why (1 line): d1 mein baseURL hai, phir bhi yahan kyun nahi mila?
//      File ka variable file ke andar rehta hai (module scope). Isliye baseURL bina kuch kiye yahan nahi aata
// ------------------------------------------------------------
// (d) Playwright soch (koi code nahi):
//     tests/login.spec.ts mein `const user = ...` hai aur tests/cart.spec.ts mein bhi `const user = ...`.
//     Playwright dono files chalata hai. Problem aayegi? (haan / nahi) + 1 line Why:
//     Jawab: Dono .spec.ts files alag modules hain, isliye har file ka apna scope hota hai. 
//      Dono mein const user declare karne se naming conflict nahi aayega.
//
// ------------------------------------------------------------

console.log("baseURL:", baseURL); // (c) trap – sirf (c) mein uncomment karo, LAST line hi rehne do
