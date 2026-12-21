// Lesson 1.10 - Step 13: sort ke traps (text sort vs compare function)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Note: har part ka apna alag array hai, taaki parts ek doosre ko na chhedein.

// ---------- (a) Naam sort ----------
const browsers = ["webkit", "firefox", "chromium"];
console.log(browsers.sort());

// (a) Output kya aayega?
//   Guess: [ 'chromium', 'firefox', 'webkit' ]
//   Actual: [ 'chromium', 'firefox', 'webkit' ]
//   ✅ / ❌ :  ✅


// ---------- (b) ⚠️ TRAP: numbers bina compare function ----------
const pageNumbers = [10, 9, 1, 2, 20];
console.log(pageNumbers.sort());

// (b) Output kya aayega? Dhyan se: default sort har number ko TEXT bana ke lagata hai,
//     aur text mein pehla character pehle dekha jaata hai.
//   Guess: [ 1, 10, 2, 20, 9]
//   Actual: [ 1, 10, 2, 20, 9 ]
//   ✅ / ❌ : ✅ 
//   Why (1 line, is code ki values ke saath): 10 ya 20 kahan aaye, aur kyun?
//   Answer: kuki ye har values ko string bana kar sort apply karta hai and number string sort me 1st char compare hota hai


// ---------- (c) Kaam: khud likho (prices chhote se bade) ----------
const prices = [1299, 499, 150, 2000];

// Kaam: prices.sort(...) mein compare function do taaki CHHOTE se BADA order aaye.
//   Result const lowToHigh mein rakho.
// Neeche ki line mat badlo, apni const lowToHigh wali line uske UPAR likho.

// YOUR CODE (const lowToHigh = ...):
const lowToHigh = prices.sort((a, b) => a - b);

console.log("Low to High:", lowToHigh);

//   Guess: Low to High: [ 150, 499, 1299, 2000 ]
//   Actual: Low to High: [ 150, 499, 1299, 2000 ]
//   ✅ / ❌ :  ✅


// ---------- (d) Kaam: khud likho (sabse slow test pehle) ----------
const loadTimes = [300, 1200, 50, 800];

// Kaam: loadTimes.sort(...) mein compare function do taaki BADE se CHHOTA order aaye
//   (sabse slow test sabse upar). Result const slowestFirst mein rakho.
// Neeche ki line mat badlo, apni const slowestFirst wali line uske UPAR likho.

// YOUR CODE (const slowestFirst = ...):

const slowestFirst = loadTimes.sort((a, b) => b - a);

console.log("Slowest first:", slowestFirst);

//   Guess: Slowest first: [ 1200, 800, 300, 50 ]
//   Actual: Slowest first: [ 1200, 800, 300, 50 ]
//   ✅ / ❌ :   ✅ 
//   Sawaal (1 line): (c) aur (d) ke compare function mein farak kya hai?
//   Answer: ascending ke liye a - b use karte hai and isme agar a, b se chota hai to negative aayega
//   to a, b se pahle aayega and agar result positive aaya to b, a se pahle aayega and ascending order me sort hoga array
//   descending order meiskaulta hota hai
