// Lesson 1.11 - Step 2 TASK: bracket notation
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 02-bracket-notation.js

const settings = { timeout: 30000, retries: 2, headless: true };
const key = "retries";

// (a) Yeh 3 lines kya print karengi?
//     Dhyan do: key ek variable hai, uski value "retries" hai.
console.log("a1)", settings["timeout"]); // 30000
console.log("a2)", settings[key]); // 2
console.log("a3)", settings.key); // undefined
//   Guess:
// a1) 30000
// a2) 2
// a3) undefined
//   Actual:
// a1) 30000
// a2) 2
// a3) undefined
//   ✅ / ❌ : ✅ 
//   Why (1 line): a2 aur a3 mein alag output kyun aaya? EXACT farq batao
//   (har line mein JS kaunsi key dhoondh raha hai?)
//   Answer: a2 me variable ke through key se value le rahe hai and vokey present hai object me 
// but a3 me directobject me key find kar rahe hai key text se but nhi hai present so undefined


// (b) Kaam: har test suite ka apna timeout hai.
const timeouts = { smoke: 5000, regression: 30000, e2e: 60000 };
const suiteA = "regression";
const suiteB = "sanity";      // ⚠️ yeh suite timeouts object mein NAHI hai

//     Rule 1: timeout variable (suiteA / suiteB) se nikalna hai. "regression" ya "sanity"
//             seedha type NAHI karna.
//     Rule 2: agar suite object mein nahi hai, toh default 10000 milna chahiye.
//             Hint: missing key → undefined aata hai. undefined pe default dene wala
//             operator 1.5 mein seekha tha: ?? (sirf null/undefined pe right side deta hai).
//     2 lines likho, result const mein store karo:
//       const timeoutA = ...   (suiteA ke liye)
//       const timeoutB = ...   (suiteB ke liye)
//     Phir yeh line rehne do (neeche already likhi hai) aur run karo.

// YOUR CODE (2 lines):
const timeoutA = timeouts[suiteA] ?? 10000;
const timeoutB = timeouts[suiteB] ?? 10000;

console.log("b)", timeoutA, timeoutB);
//   Guess: b) 30000 10000
//   Actual: b) 30000 10000
//   ✅ / ❌ :   ✅ 
//   Sawaal: agar Rule 2 wala ?? hata do, toh timeoutB kya hoga? (1 line)
//   Answer: undefined kuki key sanity present hi nhi hai object me


// (c) Kaam: API headers object
const headers = {
  "Content-Type": "application/json",
  "x-request-id": "REQ-777",
};
//     "x-request-id" ki value print karo (1 line). Phir guess + run.

// YOUR CODE (1 line):
console.log(headers["x-request-id"]);

//   Guess: REQ-777
//   Actual: REQ-777
//   ✅ / ❌ : ✅


// ===================== ⚠️ TRAP: neeche hi rehne do =====================
// (d) Yeh line kya karegi? Value aayegi ya error? Error ho toh NAAM + message likho.
//     Hint: dot ke saath "-" ko JS minus (ghatana) samajhta hai.
//     Toh yeh line JS ke liye: headers.x  minus  request  minus  id
console.log("d)", headers.x - request - id); // ReferenceError: request is not defined

//   Guess: ReferenceError: request is not defined
//   Actual (error ki pehli line exact copy): ReferenceError: request is not defined
//   ✅ / ❌ :  ✅ 
//   Why (1 line): error mein "request" ka naam kyun aaya?
//   Answer: kuki JS me minus request le raha hai and request naam ka koi variable hai hi nhi
