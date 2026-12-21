// Lesson 1.11 - Step 9 TASK: content kaise compare karein
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 09-compare-content.js
const { isDeepStrictEqual } = require("node:util");   // deep equal tool (bas copy samjho)

// (a) join
console.log("a1)", [10, 20] === [10, 20]); // false
console.log("a2)", [10, 20].join()); // 10,20
console.log("a3)", [10, 20].join() === [10, 20].join()); // true
console.log("a4)", [10, 20].join() === ["10", "20"].join());   // ⚠️ true
//     Hint a2: join kya RETURN karta hai? array ya text? (default separator: comma, bina space) // text
//     Hint a4: numbers vs strings. Text banne ke baad dono kaise dikhenge? // string text
//   Guess:
// a1) false
// a2) 10,20
// a3) true
// a4) true
//   Actual:
// a1) false
// a2) 10,20
// a3) true
// a4) true
//   ✅ / ❌ :   ✅ 
//   Why (1 line): a1 false, a3 true. Dono mein same numbers hain. EXACT farq kya hai?
//   Answer: a1 me object 2 hai and dono ke ghar alag hai iss liye false but a3 me .join karke
// object ko text me convert karke comparision ho raha hai like primitive data iss liye true


// (b) JSON.stringify
const apiUser = { id: 7, status: "active" };
const expectedA = { id: 7, status: "active" };
const expectedB = { status: "active", id: 7 };   // ⚠️ same data, order alag

console.log("b1)", JSON.stringify(apiUser)); // {"id":7,"status":"active"}
console.log("b2)", JSON.stringify(apiUser) === JSON.stringify(expectedA)); // true
console.log("b3)", JSON.stringify(apiUser) === JSON.stringify(expectedB)); // false
//     Hint b1: JSON text mein keys aur string values double quotes " " mein hoti hain, spaces nahi.
//   Guess:
// b1) {"id":7,"status":"active"}
// b2) true
// b3) false
//   Actual:
// b1) {"id":7,"status":"active"}
// b2) true
// b3) false
//   ✅ / ❌ :  ✅ 

// stringify keys ko jis order mein hain usi order mein text banata hai, toh order alag 
// → text alag → false. Deep equal har key → value jodi milata hai, order nahi dekhta → true.

// (c) Deep equal (Playwright ka toEqual yahi karta hai)
console.log("c1)", isDeepStrictEqual(apiUser, expectedB)); // true
console.log("c2)", isDeepStrictEqual({ retries: 2 }, { retries: "2" })); // false
//   Guess:
// c1) true
// c2) false
//   Actual:
// c1) true
// c2) false
//   ✅ / ❌ :  ✅
//   Why (1 line): b3 false aaya, par c1 true. Dono mein same 2 objects hain. EXACT farq kya hai?
//   Answer: b3 me stringify hai jo object ka content compare karta hai but order agar different hua to
// false de dega on the other hand isDeepStrictEqual object me chahiye order change ho bs content same 
// hona chahiye to true dega else false


// (d) Kaam: sorted-column test (1.10 jaisa)
//     Rule 1: expected list toSorted() se banao (sort NAHI, woh original badalta hai).
//     Rule 2: compare join() se karo, result const mein store karo.
//     2 lists ke liye karo (dono ke liye same tareeka):
const namesOnPageA = ["Banana", "Apple", "Cherry"];   // sorted NAHI hai
const namesOnPageB = ["Apple", "Banana", "Cherry"];   // sorted hai
//       const isSortedA = ...
//       const isSortedB = ...
//     Neeche wali console.log line already likhi hai, use rehne do.
//     Expected output:  d) false true

// YOUR CODE (2 ya 4 lines):
const isSortedA = namesOnPageA.toSorted().join() === namesOnPageA.join();
const isSortedB = namesOnPageB.toSorted().join() === namesOnPageB.join();


console.log("d)", isSortedA, isSortedB);
//   Guess: d) false true
//   Actual: d) false true
//   ✅ / ❌ :  ✅ 


// (e) Sawaal (sirf likhna hai, run nahi): Playwright mein toBe lagaoge ya toEqual?
//     Rule yaad: "same ghar?" → toBe,  "same saaman?" → toEqual.
//     e1) expect(response.status()).___(200)                        → toBe
//     e2) expect(userObject).___({ name: "Asha", role: "admin" })   → toEqual
//     e3) expect(browserNames).___(["chromium", "firefox"])         → toEqual
//     e4) expect(pageTitle).___("Login")                            → toBe
