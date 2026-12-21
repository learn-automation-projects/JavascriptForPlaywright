// Lesson 1.12 - Step 8 TASK: ES6+ tour (**, _, Number.isNaN, string checks, padStart, trim, Array.from, flat)
// Run: node 08-es6-tour.js
//
// Har part ka tareeka:
//   1) "Pehle yeh batao" ka answer likho (khaali mat chhodna)
//   2) Guess likho (run karne se PEHLE)
//   3) File run karo, Actual EXACT copy karo (khaali nahi)
//   4) ✅ ya ❌ lagao -> Guess se nahi, KAAM (spec) se milao
//   5) Answer mein ISI file ki values likho (demo ki nahi)

// =====================================================================
// (a) ** aur _
// =====================================================================
console.log("a)", 3 ** 2, "|", 100 * 2 ** 3, "|", 5_000 + 500, "|", Number("5_000"));

// Pehle yeh batao: Number("5_000") kya dega, aur kyun? (ek line)
// Answer: NaN dega kyunki Number() numeric string mein underscore (_) ko thousands separator ki 
// tarah accept nahi karta; "5_000" valid numeric string nahi hai. 
// Guess: a) 9 | 800 | 5500 | NaN
// Actual: a) 9 | 800 | 5500 | NaN
// ✅/❌:✅

// =====================================================================
// (b) isNaN vs Number.isNaN
// =====================================================================
console.log("b)", isNaN("12px"), "|", Number.isNaN("12px"), "|", Number.isNaN(Number("12px")));

// Pehle yeh batao: beech wala Number.isNaN("12px") true dega ya false? Kyun?
// Answer: false dega kuki Number.isNaN ke ander jo value hai vo check karta hai kiactual me NaN hai ya nhi
// Guess: b) true | false | true
// Actual: b) true | false | true
// ✅/❌:✅

// =====================================================================
// (c) Khud likho: URL check
// =====================================================================
const currentUrl = "https://qa.store.com/Cart?step=2";

// Kaam: 3 variables banao (har ek true/false ho):
//   isSecure -> URL "https://" se SHURU hota hai?
//   onCart   -> URL mein "/cart" hai? (⚠️ URL mein "Cart" capital hai -> phir bhi true aana chahiye)
//   lastStep -> URL "step=2" pe KHATAM hota hai?
// Output BILKUL yeh ho:  c) true | true | true
// YOUR CODE:
const isSecure = currentUrl.startsWith("https://");
const onCart = currentUrl.includes("/cart");
const lastStep = currentUrl.endsWith("step=2");

// Code ke baad `//` hatao:
console.log("c)", isSecure, "|", onCart, "|", lastStep);

// Pehle yeh batao: sirf currentUrl.includes("/cart") likhte toh onCart kya hota? Kyun?
// Answer: false hota, kyunki includes() case-sensitive hota hai. 
// URL mein "Cart" capital C hai, jabki hum "/cart" small c se search kar rahe hain.
// Guess: c) true | false | true
// Actual: c) true | false | true
// ✅/❌:✅

const onCartNew = currentUrl.toLowerCase().includes("/cart");
console.log("c)", isSecure, "|", onCartNew, "|", lastStep);
// c) true | true | true

// =====================================================================
// (d) Khud likho: test case IDs
// =====================================================================
const caseNumbers = [5, 42, 300];

// Kaam: `const caseIds = ...` banao (map + padStart), jo har number ko 3 digit ka ID bana de.
// Output BILKUL yeh ho:  d) [ 'TC-005', 'TC-042', 'TC-300' ]
//   - "005", "042" hard-code NAHI
// YOUR CODE:
const caseIds = caseNumbers.map((n)=> `TC-${String(n).padStart(3, "0")}`);

// Code ke baad `//` hatao:
console.log("d)", caseIds);

// Pehle yeh batao: padStart se pehle String(...) kyun lagana padega?
// Answer: kuki hmare pass array numbers ka hai and padStart method string me lagta hai 
// Guess: d) [ 'TC-005', 'TC-042', 'TC-300' ]
// Actual: d) [ 'TC-005', 'TC-042', 'TC-300' ]
// ✅/❌:✅

// =====================================================================
// (e) Khud likho: page se aaya price saaf karo
// =====================================================================
const priceOnPage = "  Rs.2,49,999  ";

// Kaam: `const price = ...` EK chain mein: spaces hatao -> "Rs." hatao -> SAARE commas hatao -> Number
// Output BILKUL yeh ho:  e) 249999 | invalid? false
//   - "invalid?" ke baad Number.isNaN(price) ka result
// YOUR CODE:
const price = Number(priceOnPage.trim().replace("Rs.", "").replaceAll(",", ""));

// Code ke baad `//` hatao:
console.log("e)", price, "| invalid?", Number.isNaN(price));
console.log(typeof price)
// Pehle yeh batao: replaceAll ki jagah replace(",", "") likhte toh price kya hota?
// Answer: replaceAll ki jagah replace(",", "") likhte toh price me only first , replace hota rest all rahte 249,999 hota

// Guess: e) 249,999 | invalid? false
// Actual: e) 249,999 | invalid? false
// ✅/❌: ✅

// =====================================================================
// (f) Khud likho: Array.from + flat
// =====================================================================
const batches = [["u1", "u2"], ["u3"], ["u4", "u5"]];

// Kaam 1: `const allUsers = ...` (flat se) -> sab users ek seedhe array mein
// Kaam 2: `const orderIds = ...` (Array.from se) -> 3 IDs: order-1, order-2, order-3
// Output BILKUL yeh ho:
//   f1) [ 'u1', 'u2', 'u3', 'u4', 'u5' ] | 5
//   f2) [ 'order-1', 'order-2', 'order-3' ]
//   - 5 hard-code NAHI (allUsers se nikaalo)
// YOUR CODE:
const allUsers = batches.flat();
const orderIds = Array.from({length: 3}, (_, i)=> `order-${i+1}`)

// Code ke baad `//` hatao:
console.log("f1)", allUsers, "|", allUsers.length);
console.log("f2)", orderIds);

// ⚠️ Pehle yeh batao: [1, [2, [3]]].flat() kya dega? (sirf likho, run ki zaroorat nahi)
// Answer: [1, 2, [3]]
// Guess:
// f1) [ 'u1', 'u2', 'u3', 'u4', 'u5' ] | 5
// f2) [ 'order-1', 'order-2', 'order-3' ]
// Actual:
// f1) [ 'u1', 'u2', 'u3', 'u4', 'u5' ] | 5
// f2) [ 'order-1', 'order-2', 'order-3' ]
// ✅/❌:✅
