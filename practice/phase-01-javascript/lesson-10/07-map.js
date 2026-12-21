// Lesson 1.10 - Step 7: map (har item badlo → NAYI array, same length)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

const tests = ["login", "search", "logout"];

// ---------- (a) map ka basic ----------
const lengths = tests.map((t) => t.length);
console.log(lengths); // 5, 6, 6
console.log(tests); // [ 'login', 'search', 'logout' ]

// (a) Dono lines ka output kya aayega?
//     t.length = us text mein kitne letters hain ("login" = 5)
//   Guess:
// [ 5, 6, 6 ]
// [ 'login', 'search', 'logout' ]
//   Actual:
// [ 5, 6, 6 ]
// [ 'login', 'search', 'logout' ]
//   ✅ / ❌ : ✅ 


// ---------- (b) Kaam: khud likho (price text → numbers) ----------
// Page se prices text mein aaye hain (spaces, ₹ aur comma ke saath):
const priceTexts = [" ₹1,299 ", "₹499", " ₹2,000"];

// Kaam: priceTexts.map(...) se har text ko NUMBER banao aur result const prices mein rakho.
//   Har text pe yeh 3 kaam: trim() → replaceAll("₹", "") → replaceAll(",", "") → phir Number(...)
//   Expected: prices = [ 1299, 499, 2000 ]
// Neeche 2 line pehle se hain, unhe mat badlo. Bas unke UPAR apni const prices wali line likho.

// YOUR CODE (const prices = ...):

const prices = priceTexts.map((price) => Number(price.trim().replaceAll("₹", '').replaceAll(",", '')));

console.log(prices);
console.log(typeof prices[0]);

//   Actual: [ 1299, 499, 2000 ] -> number
//   ✅ / ❌ :   (Expected se compare karo: [ 1299, 499, 2000 ] aur number)    ✅


// ---------- (c) ⚠️ TRAP: { } lagaya par return bhool gaye ----------
const upper = tests.map((t) => t.toUpperCase() );
console.log(upper);

// (c) Output kya aayega? (1.8 ka arrow + { } wala rule yaad karo:
//     { } lagaya toh return khud likhna padta hai)
//   Guess: [ undefined, undefined, undefined ]
//   Actual: [ undefined, undefined, undefined ]
//   ✅ / ❌ :   ✅ 
//   Why (1 line, is code ki values ke saath):
//   Answer: kuki ab vobody samjh raha hai and koi return statemment nhi hai waha 
//
//   Fix: upar wali const upper line ko hi edit karo (copy mat banao), taaki
//        [ 'LOGIN', 'SEARCH', 'LOGOUT' ] aaye. Purani line chaho toh // before: comment mein rakh lo.
//   Fix ke baad Actual: [ 'LOGIN', 'SEARCH', 'LOGOUT' ]
