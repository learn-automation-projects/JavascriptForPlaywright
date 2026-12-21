// Lesson 1.10 - KNOWLEDGE CHECK (5 sawaal + 1 optional bonus)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Har sub-part ka jawab do (Guess, Actual, ✅/❌, aur jahan Why/Answer maanga hai).
// "YOUR CODE" wale parts: apni line likh ke hi file chalao, warna ReferenceError aayega.

// =====================================================================
// Q1. Basics + add/remove
// =====================================================================
const queue = ["login", "search", "cart"];
queue.push("logout"); 
const first = queue.shift(); // login

console.log(first, queue.length, queue.at(-1));
console.log(queue[queue.length]);

// (a) Pehli console.log line ka output? (pehle trace likho)
//   Trace: push ke baad queue = [ 'login', 'search', 'cart', 'logout' ]
//          shift ke baad queue = [ 'search', 'cart', 'logout' ]
//   Guess: [ 'search', 'cart', 'logout' ] 3 logout -> undefined
//   Actual: login 3 logout -> undefined
//   ✅ / ❌ : ❌

// (b) Doosri console.log line ka output? Error aayega ya kuch aur?
//   Guess: undefined aaya,no error
//   Actual: undefined
//   ✅ / ❌ :   ✅

const copy = queue.slice(0, 2); // [ 'search', 'cart' ]
queue.splice(0, 1); // [ 'search' ]
console.log(copy); 
console.log(queue);

// (c) ⚠️ slice vs splice: dono lines ka output? (copy badla ya nahi?)
//   Guess: [ 'search', 'cart' ] ->  [ 'cart', 'logout' ]
//   Actual:
// [ 'search', 'cart' ]
// [ 'cart', 'logout' ]
//   ✅ / ❌ : ✅ 


// =====================================================================
// Q2. map vs filter vs forEach (same condition, teen methods)
// =====================================================================
const results = [
  { name: "login",  status: "passed" },
  { name: "search", status: "failed" },
  { name: "cart",   status: "failed" },
];

const q2a = results.map((r) => r.status === "failed"); // [ false, true, true ]
const q2b = results.filter((r) => r.status === "failed").map((r) => r.name); // [ 'search', 'cart' ]
const q2c = results.forEach((r) => r.status === "failed"); // undefined

console.log(q2a);
console.log(q2b);
console.log(q2c);

// (a) q2a ka output?
//   Guess:
// [ false, true, true ]
//   Actual:
// [ false, true, true ]
//   ✅ / ❌ :  ✅
// (b) q2b ka output? (chain hai: pehle filter, phir map)
//   Guess:  [ 'search', 'cart' ]
//   Actual: [ 'search', 'cart' ]
//   ✅ / ❌ :
// (c) q2c ka output?
//   Guess: undefined
//   Actual: undefined
//   ✅ / ❌ : ✅
// (d) Why (1-2 line, apne shabdon mein, IS code ki values ke saath): kuki foreach undefined return karta hai
//     q2a aur q2b mein farak kyun aaya? (map ne tokri mein kya daala, filter ne kya?)
//   Answer: map and filter copy banate hai original array ki and usme output save karke dete hai


// =====================================================================
// Q3. find / some / every
// =====================================================================
const users = [
  { name: "Ravi", role: "viewer" },
  { name: "Asha", role: "admin" },
];

console.log(users.find((u) => u.role === "editor")); // undefined
console.log(users.some((u) => u.role === "admin")); // true
console.log(users.every((u) => u.role === "admin")); // false

// (a) Teeno lines ka output?
//   Guess:
// undefined
// true
// false
//   Actual:
// undefined
// true
// false
//   ✅ / ❌ :  ✅

const errorMessages = [];   // page pe ek bhi message nahi mila
console.log(errorMessages.every((m) => m === "")); // true
console.log(errorMessages.some((m) => m === "")); // false

// (b) ⚠️ Khaali array: dono lines ka output?
//   Guess: true -> false
//   Actual: true -> false
//   ✅ / ❌ : ✅ 
//   Why (1 line, apne shabdon mein): khaali array pe every ne aisa jawab kyun diya?
//   Answer: every me koi false hua, jab kuch hai hi nhi to true and some ke case me koi 1 bhi true hua nhi, to false

// (c) Kaam: khud likho. Requirement: "page pe KOI BHI message "Error" nahi hona chahiye".
//     messages array di hai. const noError mein true/false rakho.
//     (some ya every, jo sahi lage woh chuno. Zaroorat ho toh 1.5 ka ! bhi use kar sakte ho.)
const messages = ["Saved", "Error", "Done"];

// YOUR CODE (const noError = ...):
const noError = messages.every((m) => m !== "Error") // false
console.log("No error?", noError);

//   Guess:
//   Actual:
//   ✅ / ❌ :
//   Sawaal (1 line): requirement padh ke tumne kaunsa method kyun chuna?
//   Answer: every kuki mujhe check karna tha koi bhi message me error na aaye


// =====================================================================
// Q4. reduce (trace with VALUES)
// =====================================================================
const cart = [
  { name: "Pen",    price: 200, qty: 2 }, // 400 + 200 + 300
  { name: "Book",   price: 50,  qty: 4 },
  { name: "Bottle", price: 300, qty: 1 },
];
const displayedTotal = 900;

const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
console.log("Total:", total, "| Matches page?", total === displayedTotal);

// (a) Trace table bharo (har round ki VALUE):
//     round | acc (shuru mein) | item   | return
//     0     |         0        | Pen    | 400 (0+200*2)
//     1     |         400      | Book   | 600 (400 + 50 * 4)
//     2     |         300      | Bottle | 900 (600 + 300 * 1)
//   Guess (output line):  Total: 900 | Matches page? true
//   Actual: Total: 900 | Matches page? true
//   ✅ / ❌ :✅ 

// (b) Kaam: khud likho (chaining). Sirf un items ka total jinki qty 1 se ZYADA hai.
//     cart.filter(...).reduce(...), result const multiQtyTotal mein. Initial value 0.

// YOUR CODE (const multiQtyTotal = ...):
const multiQtyTotal = cart.filter((ci) => ci.qty > 1).reduce((acc, item) => acc + item.price * item.qty, 0)

console.log("Multi-qty total:", multiQtyTotal);
//   Guess: Multi-qty total: 600
//   Actual: Multi-qty total: 600
//   ✅ / ❌ :

// =====================================================================
// Q5. sort traps
// =====================================================================
const ids = [5, 25, 100, 3];
console.log(ids.sort());

// (a) ⚠️ Output?
//   Guess: [ 100, 25, 3, 5 ]
//   Actual: [ 100, 25, 3, 5 ]
//   ✅ / ❌ :   ✅
//   Why (1 line, IS code ki values ke saath): 100 kahan aaya aur kyun?
//   Answer: 100 first me aaya kuki string me 1st letter se comparison hua

// (b) Code review: ek teammate ne "Price: Low to High" ka test aise likha.
//     Page pe BUG hai (prices sorted NAHI hain). Dekho test kya bolta hai:
const pagePrices = [450, 99, 1200];
// before: const expectedPrices = pagePrices.sort((a, b) => a - b);
const expectedPrices = pagePrices.toSorted((a, b) => a - b);
console.log("Sorted?", pagePrices.join() === expectedPrices.join());

//   Guess: Sorted? true
//   Actual: Sorted? true
//   ✅ / ❌ :   ✅ 
//   Why (1 line, apne shabdon mein): bug hone ke baawajood test ne aisa kyun bola?
//   Answer: kuki array same hi hai bs label change kar dia hai uska
//   Fix: upar wali const expectedPrices line mein SIRF ek shabd badlo (baaki sab same),
//        taaki test sahi jawab de. Purani line chaho toh // before: comment mein rakh lo.
//   Fix ke baad Actual (output line copy karo): Sorted? false


// =====================================================================
// ⭐ BONUS (optional): Playwright jaisa poora check
// =====================================================================
// Page se allTextContents() ne yeh diya:
const priceTexts = [" ₹1,200 ", "₹0", "", " ₹450"];

// Kaam (3 lines likho):
//   1) const pagePriceNums = priceTexts ... chain: trim → khaali hatao → ₹ aur comma hata ke Number
//   2) const allPositive = ... (list khaali NA ho, AUR saari prices 0 se zyada hon)
//   3) const badPrices = ... (filter se woh prices jo 0 ya usse kam hain)
// Neeche ki 3 lines mat badlo.

// YOUR CODE (3 lines):
const pagePriceNums = priceTexts.map((pt) => pt.trim()).filter((pt) => pt !== "").map((pt) => Number(pt.replaceAll("," , "").replaceAll("₹", "")));
// belowone is incorrect
const allPositive = pagePriceNums.length !== 0 ? pagePriceNums.filter((p) => p > 0 ) : "List is empty";
// belowone is requirement
const allPositiveB = pagePriceNums.length > 0 && pagePriceNums.every((p) => p > 0);
const badPrices = pagePriceNums.filter((p) => p <= 0 );

console.log("Prices:", pagePriceNums);
console.log("All positive?", allPositive);
console.log("Bad prices:", badPrices);

//   Guess (3 lines):
// Prices: [ 1200, 0, 450 ]
// All positive? [ 1200, 450 ]
// Bad prices: [ 0 ]
//   Actual:
// Prices: [ 1200, 0, 450 ]
// All positive? [ 1200, 450 ]
// Bad prices: [ 0 ]
//   ✅ / ❌ : ✅ 
