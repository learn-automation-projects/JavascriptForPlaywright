// Lesson 1.11 - Step 6 TASK: Object.keys / values / entries
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 06-keys-values-entries.js

// Har browser pe kitne tests chale:
const testsPerBrowser = { chromium: 10, firefox: 6, webkit: 4 };

// (a) Har line kya RETURN karti hai?
console.log("a1)", Object.keys(testsPerBrowser)); // [ 'chromium', 'firefox', 'webkit' ]
console.log("a2)", Object.values(testsPerBrowser));// [ 10, 6, 4 ]
console.log("a3)", Object.keys(testsPerBrowser).length); // 3 
console.log("a4)", testsPerBrowser.length);   // ⚠️ undefined

//     Hint: keys → keys ka array, values → values ka array.
//           a4: object mein "length" naam ki key hai kya? Key nahi mili toh kya aata hai?
//  length naam ki key nhi hai and undefined aata hai
//   Guess:
// a1) [ 'chromium', 'firefox', 'webkit' ]
// a2) [ 10, 6, 4 ]
// a3) 3
// a4) undefined
//   Actual:
// a1) [ 'chromium', 'firefox', 'webkit' ]
// a2) [ 10, 6, 4 ]
// a3) 3
// a4) undefined
//   ✅ / ❌ : ✅ 


// (b) entries: jodiyon ka array
console.log("b1)", Object.entries(testsPerBrowser));
//     Hint: har jodi = [key, value], aur saari jodiyan ek bade array mein.
//   Guess: 
// b1) [
//   [ 'chromium', 10 ],
//   [ 'firefox', 6 ],
//   [ 'webkit', 4 ]
// ]
//   Actual: b1) [ [ 'chromium', 10 ], [ 'firefox', 6 ], [ 'webkit', 4 ] ]
//   ✅ / ❌ :  ✅

for (const [browser, count] of Object.entries(testsPerBrowser)) {
  console.log("b2)", browser, "=", count);
}
//     Har round mein ek jodi aati hai. Pehla item → browser, doosra → count.
//   Guess: 
// b2) chromium = 10
// b2) firefox = 6
// b2) webkit = 4
//   Actual:
// b2) chromium = 10
// b2) firefox = 6
// b2) webkit = 4
//   ✅ / ❌ :  ✅ 


// (c) Kaam: saare browsers ke tests ka TOTAL nikalo.
//     Rule: Object.values se numbers ka array lo, phir 1.10 ka reduce lagao (initial value 0).
//     Result const mein store karo:  const totalTests = ...
//     Neeche wali console.log line already likhi hai, use rehne do.
//     Expected output:  c) Total: 20

// YOUR CODE (1 line):
const totalTests = Object.values(testsPerBrowser).reduce((acc, c) => acc + c, 0);

console.log("c) Total:", totalTests);
//   Guess: c) Total: 20
//   Actual: c) Total: 20
//   ✅ / ❌ :   ✅ 


// (d) Kaam: sirf un browsers ko print karo jinke tests 6 YA USSE ZYADA hain.
//     Rule 1: for..of + Object.entries wala loop use karo (b2 jaisa).
//     Rule 2: loop ke andar if lagao. "6 ya usse zyada" → dhyan se (firefox ka count exactly 6 hai).
//     Print format (har line):  d) chromium → 10
//     Expected output:
//       d) chromium → 10
//       d) firefox → 6

// YOUR CODE (loop):
for (const [browser, count] of Object.entries(testsPerBrowser)) {
  if (count >= 6) {
    console.log(`d) ${browser} → ${count}`);
  }
}

//   Guess:
//       d) chromium → 10
//       d) firefox → 6
//   Actual:
// d) chromium → 10
// d) firefox → 6
//   ✅ / ❌ :  ✅ 
//   Sawaal: webkit kyun print nahi hua? (1 line, value ke saath)
//   Answer: kuki condition me 6 ya usse jyada tha but webkit ke liye 4 tha count iss liye
