// Lesson 1.10 - Step 8: filter (sirf matching items rakho → NAYI array)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

// ---------- (a) filter ka basic ----------
const loadTimes = [1200, 3500, 800, 4100];
const slow = loadTimes.filter((t) => t > 3000);
console.log(slow); 
console.log(loadTimes);

// (a) Dono lines ka output kya aayega?
//   Guess:
// [ 3500, 4100 ]
// [ 1200, 3500, 800, 4100 ]
//   Actual:
// [ 3500, 4100 ]
// [ 1200, 3500, 800, 4100 ]
//   ✅ / ❌ :  ✅ 


// ---------- (b) Kaam: khud likho (sirf failed tests) ----------
const results = [
  { name: "login",    status: "passed" },
  { name: "search",   status: "failed" },
  { name: "cart",     status: "passed" },
  { name: "checkout", status: "failed" },
];

// Kaam: results.filter(...) se sirf woh items rakho jinka status "failed" hai.
//   Result const failed mein rakho. (har item r hai → r.status se uska status milega)
// Neeche ki 2 lines mat badlo, apni const failed wali line unke UPAR likho.

// YOUR CODE (const failed = ...):
const failed = results.filter((r) => r.status === "failed");

console.log(failed);
console.log("Failed count:", failed.length);

//   Guess (2 lines, poori value):
// [
//   { name: 'search', status: 'failed' },
//   { name: 'checkout', status: 'failed' }
// ]
// Failed count: 2

//   Actual:
// [
//   { name: 'search', status: 'failed' },
//   { name: 'checkout', status: 'failed' }
// ]
// Failed count: 2
//   ✅ / ❌ : ✅ 

// ---------- (c) Koi match nahi mila toh? ----------
const skipped = results.filter((r) => r.status === "skipped");
console.log(skipped); // []
console.log("Skipped count:", skipped.length); // 0

// (c) Output kya aayega? Koi bhi status "skipped" nahi hai.
//     Error aayega? undefined aayega? Ya kuch aur?
//   Guess:
// []
// Skipped count: 0
//   Actual:
// []
// Skipped count: 0
//   ✅ / ❌ : ✅

// ---------- (d) ⚠️ TRAP: filter ki jagah map likh diya ----------
const check = loadTimes.map((t) => t > 3000);
console.log(check);

// (d) Yahan (a) jaisa hi callback hai, bas filter ki jagah map hai. Output kya aayega?
//   Guess: [ false, true, false, true ]
//   Actual: [ false, true, false, true ]
//   ✅ / ❌ :  ✅
//   Why (1 line, is code ki values ke saath): map ne aisa kyun diya, aur filter ne (a) mein alag kyun?
//   Answer: kuki map jo result aata hai usko save karta rahta hai and last me array bana deta hai
