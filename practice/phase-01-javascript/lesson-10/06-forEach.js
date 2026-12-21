// Lesson 1.10 - Step 6: forEach (har item pe ek kaam karo)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

const tests = ["login", "search", "logout"];

// ---------- (a) Named function ko callback banake do ----------
function printTest(name) {
  console.log("Running:", name);
}

tests.forEach(printTest);      // printTest bina () ke → function DE rahe hain, chala nahi rahe

// (a) Output kya aayega? (kitni lines?)
//   Guess:
// Running: login
// Running: search
// Running: logout
//   Actual:
// Running: login
// Running: search
// Running: logout
//   ✅ / ❌ :   ✅


// ---------- (b) Kaam: khud likho (arrow + index) ----------
// tests.forEach likho, arrow callback (item, index) ke saath, jo yeh print kare:
//   Test 1: login
//   Test 2: search
//   Test 3: logout
// Hint: index 0 se shuru hota hai, par output mein number 1 se chahiye.

// YOUR CODE:
tests.forEach((item, index) => {
  console.log(`Test ${index+1}: ${item}`);
});

//   Actual:
// Test 1: login
// Test 2: search
// Test 3: logout
//   ✅ / ❌ : ✅


// ---------- (c) ⚠️ forEach kya RETURN karta hai? ----------
const result = tests.forEach((item) => item.toUpperCase());
console.log("result:", result);

// (c) Output kya aayega? Kya result mein [ 'LOGIN', 'SEARCH', 'LOGOUT' ] aayega?
//   Guess: result: undefined
//   Actual: result: undefined
//   ✅ / ❌ :  ✅
//   Why (1 line):
//   Answer: Kuch return nahi karta: hamesha undefined deta hai. Iska kaam sirf “har item pe kuch karo” hai (print, click, push). Nayi list nahi banata.
// Callback ne har round mein "LOGIN", "SEARCH", "LOGOUT" return kiya, par forEach un values ko phenk deta hai (kahin jama nahi karta). forEach khud undefined return karta hai, isliye result = undefined.

// ===================== ⚠️ TRAP: neeche hi rehne do (crash hoga) =====================
// (d) Yahan printTest ke saath () laga diya. 1.8 ka fn vs fn() yaad karo:
//     printTest   = function de diya (forEach baad mein chalayega)
//     printTest() = function ABHI chala diya, aur uska RETURN forEach ko de diya
//     printTest kuch return nahi karta → toh forEach ko kya mila?
tests.forEach(printTest());
//   Guess (crash se pehle kuch print hoga? phir error ka naam + message): TypeError: undefined is not a function
//   Actual (exact copy): Running: undefined   -> TypeError: undefined is not a function
//   ✅ / ❌ : ❌
//   Why (1 line):
//   Answer: kuki printTest kuch return nhi kar raha so usse foreach(undefined) mila and error
// undefined is not a function
