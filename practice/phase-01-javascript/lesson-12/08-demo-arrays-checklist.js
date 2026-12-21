// Lesson 1.12 - Step 8B DEMO: ES6+ array features + "ab tak kya seekha" checklist
// Run: node 08-demo-arrays-checklist.js

// ---------- Part A: includes (review 1.10) + NaN wala farq ----------
const statuses = [200, 201, 404];
// LONG
console.log("A1)", statuses.indexOf(404) !== -1);
// SHORT
console.log("A2)", statuses.includes(404));

// 8A se jodo: NaN ko indexOf nahi dhoondh paata, includes dhoondh leta hai
const prices = [499, NaN, 999];
console.log("A3)", prices.indexOf(NaN), "|", prices.includes(NaN));

// ---------- Part B: Array.from -> kisi cheez se naya array banao ----------
// B1) string se array (har letter alag)
console.log("B1)", Array.from("QA"));

// B2) test data banana: 3 users
// LONG: khaali array + for loop + push
const usersLong = [];
for (let i = 0; i < 3; i++) {
  usersLong.push(`user${i + 1}@test.com`);
}
console.log("B2)", usersLong);

// SHORT: Array.from({ length: kitne }, (item, index) => kya banana hai)
const usersShort = Array.from({ length: 3 }, (_, i) => `user${i + 1}@test.com`);
console.log("B3)", usersShort);
// `_` = pehla param (item) chahiye nahi, isliye naam `_` rakh diya. Kaam ka param `i` (index) hai.

// ---------- Part C: flat -> array ke andar array ko ek seedha array ----------
// Jaise 3 pages se product names aaye (har page ka apna array)
const pages = [["shoes", "bags"], ["watch"], ["belt", "cap"]];

// LONG: for..of + spread se push
const allLong = [];
for (const pageItems of pages) {
  allLong.push(...pageItems);
}
console.log("C1)", allLong);

// SHORT
console.log("C2)", pages.flat());
console.log("C3) original safe?", pages);

// ⚠️ flat() sirf EK level kholta hai
const deep = [1, [2, [3, [4]]]];
console.log("C4)", deep.flat());
console.log("C5)", deep.flat(Infinity));   // saare level

// =====================================================================
// Part D: CHECKLIST -> ES6+ (2015 ke baad) mein se ab tak kya seekh chuke
// =====================================================================
// Feature                          Kahan seekha
// let / const                      1.3
// Arrow function () => {}          1.8
// Default parameter (x = 10)       1.8
// Template literal `${}`           1.1 / 1.12 Step 7
// ?? aur ?.                        1.5 / 1.11
// for..of                          1.7
// Spread [...a] / {...o}           1.10 / 1.11 / 1.12 Step 5
// Rest (...args)                   1.12 Step 6
// Destructuring {a} / [a]          1.12 Step 1-4
// Shorthand { name } , methods     1.11
// Object.entries / Object.values   1.11
// map / filter / find / includes   1.10
// ** , 1_000 , Number.isNaN        1.12 Step 8A
// padStart / startsWith / trim     1.12 Step 8A
// Array.from / flat                1.12 Step 8B
//
// =====================================================================
// Part E: AAGE AAYEGA (abhi sirf naam)
// =====================================================================
// import / export (modules)        1.13 (agla lesson)
// class                            aage (Page Object Model mein bahut use)
// Promise / async / await          aage (Playwright ka har step await hota hai)
// Map / Set                        aage
