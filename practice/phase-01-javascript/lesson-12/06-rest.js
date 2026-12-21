// Lesson 1.12 - Step 6 TASK: Rest `...` (params + destructuring) + spread vs rest
// Run: node 06-rest.js
//
// Har part ka tareeka:
//   1) "Pehle yeh batao" ka answer likho (khaali mat chhodna)
//   2) Guess likho (run karne se PEHLE)
//   3) File run karo, Actual EXACT copy karo (khaali nahi)
//   4) ✅ ya ❌ lagao (har part mein)
//   5) Answer mein ISI file ki values likho (demo ki nahi)

// =====================================================================
// (a) Rest parameter
// =====================================================================
function report(suite, ...results) {
  console.log("a)", suite, "|", results, "|", results.length);
}
// Note: Array ko farq nahi padta ki value pehle aa chuki hai ya nahi. Aap jo bhi, jitni baar bhejoge

report("smoke", "pass", "fail", "pass");
report("api");

// Pehle yeh batao: doosri call report("api") mein `results` ki value kya hogi? (undefined ya kuch aur?)
// Answer: result ki value [] empty array hogi
// Guess: 
// a) smoke | [ 'pass', 'fail', 'pass' ] | 3
// a) api | [] | 0
// Actual:
// a) smoke | [ 'pass', 'fail', 'pass' ] | 3
// a) api | [] | 0
// ✅/❌:❌

// =====================================================================
// (b) Spread ya Rest? (sirf pehchaano, run karne ki zaroorat nahi)
// =====================================================================
// Line 1:  const merged = [...listA, ...listB];
// Line 2:  function log(level, ...msgs) { } // function parameter
// Line 3:  const { id, ...others } = order;
// Line 4:  Math.min(...times); // function call
//
// Har line ke liye likho: SPREAD ya REST, aur kyun (dene wali jagah ya lene wali jagah?)
// Line 1: Spread
// Line 2: Rest
// Line 3: Rest
// Line 4: Spread

// =====================================================================
// (c) Khud likho: log karne se pehle secrets hatao
// =====================================================================
const apiUser = { id: 7, email: "qa@test.com", password: "P@ss123", token: "tkn-999", role: "admin" };

// Kaam: EK destructuring line likho jo:
//   - `password` aur `token` ko alag nikaale
//   - BAAKI sab `logSafe` naam ke object mein daale
//   - apiUser ko badle NAHI (koi delete nahi)
// YOUR CODE:

//destructuring + Rest
const { password, token, ...logSafe} = apiUser;

// Code ke baad `//` hatao:
console.log("c1)", logSafe);
console.log("c2) apiUser ka password abhi bhi hai?", apiUser.password);

// Pehle yeh batao: logSafe mein kaunsi keys hongi?
// Answer:  id, email and role => { id: 7, email: 'qa@test.com', role: 'admin' }
// Guess:
// c1) { id: 7, email: 'qa@test.com', role: 'admin' }
// c2) apiUser ka password abhi bhi hai? P@ss123
// Actual:
// c1) { id: 7, email: 'qa@test.com', role: 'admin' }
// c2) apiUser ka password abhi bhi hai? P@ss123
// ✅/❌: ✅
// Check: kya apiUser badla? (c2 mein password dikha ya nahi?)
// nhi badla, dikhega

// =====================================================================
// (d) Khud likho: array rest + report line
// =====================================================================
const testResults = ["login:pass", "cart:fail", "search:pass", "pay:fail"];

// Kaam:
//   - EK line: pehla result `firstResult` mein, baaki sab `remaining` mein (array rest)
//   - phir ek console.log jo BILKUL is format mein print kare (template literal se):
//       d) First: login:pass | Remaining: 3
//   - "3" ko hard-code mat karna (remaining se nikaalo)
// YOUR CODE:
const [ firstResult, ...remaining] = testResults;
console.log(`d) First: ${firstResult} | Remaining: ${remaining.length}`);


// Pehle yeh batao: `remaining` array mein kaunse items honge?
// Answer: cart:fail, search:pass, pay:fail
// Guess: d) First: login:pass | Remaining: 3
// Actual: d) First: login:pass | Remaining: 3
// ✅/❌: ✅


// =====================================================================
// (e) Khud likho: rest parameter wala function
// =====================================================================
// Kaam: `countFailures` function likho (function ya arrow):
//   - kitni bhi statuses le sake (rest parameter: ...statuses)
//   - return kare ki unme se kitne "fail" hain (filter + length)
//   - kuch na bheja ho toh 0 return kare (crash nahi)
// YOUR CODE:

// function countFailures(...statuses) {
//   let count = 0;
//   for (const s of statuses) {
//     if (s === "fail") {      // ← yeh check zaroori hai
//       count++;
//     }
//   }
//   return count;
// }
const countFailures = (...statuses) => statuses.filter((status) => status === "fail").length;

// Code ke baad `//` hatao:
console.log("e)", countFailures("pass", "fail", "fail"), "|", countFailures(), "|", countFailures(...["fail", "pass"]));

// Pehle yeh batao: teesri call `countFailures(...["fail", "pass"])` mein call wala `...` SPREAD hai ya REST?
//                  aur function ke andar `statuses` kya banega?
// Answer: SPREAD hai and  function ke andar `statuses` array banega
// Guess: e) 2 | 0 | 1
// Actual: e) 2 | 0 | 1
// ✅/❌: ✅

// =====================================================================
// (f) ⚠️ Thaila khaali reh gaya toh?
// =====================================================================
const [onlyStep, ...moreSteps] = ["login"];
const { role, ...restInfo } = { role: "admin" };
console.log("f)", onlyStep, "|", moreSteps, "|", role, "|", restInfo);

// Pehle yeh batao: moreSteps aur restInfo mein kya aayega? (undefined ya kuch aur?)
// Answer: empty aaray and empty object
// Guess: f) login | [] | admin | {}
// Actual: f) login | [] | admin | {}
// ✅/❌:✅
// Why: (rest ke baare mein ek rule apne shabdon mein)
// Rest ... multiple values ko collect karke ek array ya object mein pack karta hai. Ye baaki bachi hui values ko ek saath collect karta hai.