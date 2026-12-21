// Lesson 1.10 - Step 10: some / every (sirf true ya false)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

// ---------- (a) some aur every ka basic ----------
const prices = [499, 1299, 799];

console.log(prices.every((p) => p > 0)); // true
console.log(prices.some((p) => p > 1000)); // true
console.log(prices.every((p) => p > 1000)); // false

// (a) Teeno lines ka output kya aayega?
//     Line 1: saari prices 0 se badi hain?
//     Line 2: koi bhi price 1000 se badi hai?
//     Line 3: saari prices 1000 se badi hain?
//   Guess:
// true
// true
// false
//   Actual:
// true
// true
// false
//   ✅ / ❌ : ✅ 


// ---------- (b) Kaam: khud likho (API status codes) ----------
const statusCodes = [200, 201, 500, 200];
// 400 ya usse upar = failed request (jaise 404, 500)

// Kaam 1: const anyFailed = ...  → statusCodes.some(...) se: koi bhi code 400 ya usse upar hai?
// Kaam 2: const allOk = ...      → statusCodes.every(...) se: saare codes 400 se kam hain?
// Neeche ki 2 lines mat badlo, apni 2 lines unke UPAR likho.

// YOUR CODE (2 lines):
const anyFailed = statusCodes.some((sc) => sc >= 400); // true
const allOk = statusCodes.every((sc) => sc < 400); // false

console.log("Any failed?", anyFailed);
console.log("All OK?", allOk);

//   Guess:
// Any failed? true
// All OK? false
//   Actual:
// Any failed? true
// All OK? false
//   ✅ / ❌ :


// ---------- (c) ⚠️ TRAP: khaali array ----------
// Socho: page load nahi hua, isliye page se ek bhi price nahi mili → array khaali hai.
const pagePrices = [];

console.log(pagePrices.every((p) => p > 0)); // every ko koi false nahi mila → default jawab true
console.log(pagePrices.some((p) => p > 0)); // some ko koi true nahi mila → default jawab false

// (c) Dono lines ka output kya aayega? Dhyan se socho: khaali list mein
//     "saari prices > 0 hain?" ka jawab kya hoga?
//   Guess: 
// true
// false
//   Actual: 
// true
// false
//   ✅ / ❌ : ✅ 
//   Sawaal (1 line): agar test sirf pehli line (every) se "prices sahi hain" pass kar de,
//   toh is case (page load hi nahi hua) mein test pass hoga ya fail? Yeh achha hai ya bura?
//   Answer: Test ke liye matlab: page load nahi hua, prices [] aayi, aur test sirf every pe tha
//  → test PASS ✅ ho jaayega! Yeh bahut bura hai: page toot gaya aur test green. 
// Isko false positive kehte hain (test pass, par bug hai).

const safeCheck = pagePrices.length > 0 && pagePrices.every((p) => p > 0);   // false ✅ (sahi fail)