// Lesson 1.12 - Step 5A DEMO: Spread `...` with ARRAYS (lamba -> chhota)
// Run: node 05-demo-spread-arrays.js
//
// Spread = box ka saara saamaan TABLE pe faila do (ek-ek item alag ho jaata hai)

const smokeTests = ["login", "search"];
const extraTests = ["cart", "checkout"];

// ---------- Part A: array copy ----------
// LONG: loop + push
const copyLong = [];
for (const t of smokeTests) { copyLong.push(t); }
// MEDIUM: slice (1.10)
const copySlice = smokeTests.slice();
// SHORT: spread
const copyShort = [...smokeTests];
console.log("A1)", copyLong, copySlice, copyShort);
console.log("A2) naya array?", copyShort === smokeTests); // false -> alag box (1.11)

// A1) [ 'login', 'search' ] [ 'login', 'search' ] [ 'login', 'search' ]
// A2) naya array? false

// ---------- Part B: arrays jodna (merge) ----------
// LONG: do loops
const allLong = [];
for (const t of smokeTests) { allLong.push(t); }
for (const t of extraTests) { allLong.push(t); }
// SHORT: spread
const allShort = [...smokeTests, ...extraTests];
console.log("B1)", allLong);
console.log("B2)", allShort);

// Beech mein ya shuru/end mein item jodna
const suite = ["setup", ...smokeTests, "payment", ...extraTests, "logout"];
console.log("B3)", suite);

// B1) [ 'login', 'search', 'cart', 'checkout' ]
// B2) [ 'login', 'search', 'cart', 'checkout' ]
// B3) [
//   'setup',  'login',
//   'search', 'payment',
//   'cart',   'checkout',
//   'logout'
// ]

// ---------- Part C: function ko array ke items ALAG-ALAG dena ----------
const loadTimes = [1200, 3400, 900];

console.log("C1)", Math.max(1200, 3400, 900)); // Math.max alag-alag numbers chahta hai
console.log("C2)", Math.max(loadTimes));       // poora array ek cheez ki tarah gaya -> NaN

// LONG: loop se max
let maxLong = loadTimes[0];
for (const t of loadTimes) { if (t > maxLong) { maxLong = t; } }

// SHORT: spread -> array ko numbers mein faila do
const maxShort = Math.max(...loadTimes);       // = Math.max(1200, 3400, 900)
console.log("C3)", maxLong, "|", maxShort, "|", Math.min(...loadTimes));

// C1) 3400
// C2) NaN
// C3) 3400 | 3400 | 900

// Math.max ek built-in function hai jo alag-alag numbers leta hai (C1).
// C2: poora array ek box ki tarah gaya. Math.max box ko number nahi bana paaya, isliye NaN (1.4: Not a Number) aaya.
// C3: ...loadTimes ne box khol diya, toh call ban gayi Math.max(1200, 3400, 900). Saath mein Math.min bhi chalaya.

// ---------- Part D: string pe spread (light) ----------
console.log("D1)", [..."QA1"]); // string ke har character alag

// ---------- Part E: ⚠️ shallow yaad hai? (1.11) ----------
const users = [{ name: "Asha" }];
const usersCopy = [...users];          // naya ARRAY, par andar wala object SAME
usersCopy[0].name = "Ravi";
console.log("E1)", users[0].name, "|", usersCopy === users, "|", usersCopy[0] === users[0]);

// E1) Ravi | false | true
// usersCopy === users → false, kyunki bahar ka box naya hai
// usersCopy[0] === users[0] → true, kyunki andar wala object wahi purana hai (same address)
// Isliye copy mein naam badla toh original mein bhi badal gaya (Ravi)

// ---------- TRAP (sabse neeche) ----------
const optionalTests = undefined;       // jaise config mein extra tests diye hi nahi
const safeAll = [...smokeTests, ...(optionalTests ?? [])]; // FIX: undefined -> khaali array
console.log("FIX)", safeAll);
// FIX) [ 'login', 'search' ]

const crashAll = [...smokeTests, ...optionalTests];         // bina fix -> crash
console.log("TRAP)", crashAll);

// ...05-demo-spread-arrays.js:61
// const crashAll = [...smokeTests, ...optionalTests];
//                                     ^
// TypeError: optionalTests is not iterable