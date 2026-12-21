// Lesson 1.12 - Step 2 TASK: Nested destructuring + undefined trap
// Run: node 02-nested-destructuring-trap.js
//
// Har part ka tareeka:
//   1) "Pehle yeh batao" ka answer likho (khaali mat chhodna)
//   2) Guess likho (run karne se PEHLE)
//   3) File run karo, Actual EXACT copy karo (khaali nahi)
//   4) ✅ ya ❌ lagao
//   5) Why apne shabdon mein (value ke saath)

const testConfig = {
  use: {
    browserName: "firefox",
    viewport: { width: 1920, height: 1080 },
  },
  workers: 3,
};

// =====================================================================
// (a) Nested: kaunse variables bane?
// =====================================================================
const { workers, use: { browserName, viewport: { height } } } = testConfig;
console.log("a)", workers, "|", browserName, "|", height);

// Pehle yeh batao: is line se kitne variables bane, aur unke naam kya hain?
//                  (`use` aur `viewport` bane ya nahi?)
// Answer: workers, browserName, and height ye 3 variable hai and use and viewport nhi hai variable
// Guess: a) 3 | firefox | 1080
// Actual: a) 3 | firefox | 1080
// ✅/❌: ✅

// =====================================================================
// (b) Nested + rename + default
// =====================================================================
const { use: { viewport: { width: screenWidth }, headless = true } } = testConfig;
console.log("b)", screenWidth, "|", headless);

// Pehle yeh batao: is line ke baad `width` naam ka variable bana ya nahi? 
// Answer: width naam ka nhi balki rename karke screenWidth naam ka variable bana hai
// Guess: b) 1920 | true
// Actual: b) 1920 | true
// ✅/❌: ✅
// Why: (headless ki value kahan se aayi?): testConfig.use mein headless key nahi thi, 
// toh value undefined mili aur default true sirf variable mein laga. Object badla nahi.

// =====================================================================
// (c) `?? {}`: find kuch nahi dhoondh paaya toh?
// =====================================================================
const testUsers = [
  { role: "admin", email: "admin@test.com" },
  { role: "viewer", email: "viewer@test.com" },
];

const { email: approverEmail = "no-approver" } = testUsers.find((u) => u.role === "approver") ?? {};
const { email: adminEmail = "no-admin" } = testUsers.find((u) => u.role === "admin") ?? {};
console.log("c)", approverEmail, "|", adminEmail);

// Pehle yeh batao:
//   approver wali line mein: find kya dega? aur `?? {}` ke baad box kya hoga?
//   Answer: find undefined dega and ?? {} ke baad box {} aayega and isme email undefined hai to value no-approver
//   admin wali line mein: find kya dega? aur `?? {}` ke baad box kya hoga?
//   Answer: find { role: 'admin', email: 'admin@test.com' } ye dega and ?? {} ke baad object me email mil jayegi and 
// value admin@test.com ye hogi

// Guess: c) no-approver | admin@test.com
// Actual: c) no-approver | admin@test.com
// ✅/❌: ✅

// =====================================================================
// (d) Khud likho: `use` box missing ho toh bhi crash na ho
// =====================================================================
const ciConfig = { retries: 1 };                          // `use` hai hi nahi
const qaConfig = { use: { baseURL: "https://qa.app.com" } }; // `use` hai

// Kaam 1: `ciConfig` se `use` ke andar wala `baseURL` nikaalo, EK line mein.
//   - default "http://localhost:3000" ho
//   - `use` missing hai, toh crash nahi hona chahiye (path pe `= {}`)
//   - variable ka naam: baseURL
// YOUR CODE (Kaam 1):
const { use: { baseURL = 'http://localhost:3000' } = {} } = ciConfig

// Kaam 2: BILKUL wahi pattern `qaConfig` pe lagao, bas variable ka naam `qaURL` rakho
//   (yahan `use` hai, toh asli URL aana chahiye, default nahi)
// YOUR CODE (Kaam 2):
const { use: { baseURL: qaURL = 'http://localhost:3000' }  = {} } = qaConfig ;

// Code likhne ke baad neeche wali line ka `//` hata do:
console.log("d)", baseURL, "|", qaURL);

// Pehle yeh batao: `= {}` kis ke saath lagega: `use` ke saath ya `baseURL` ke saath?
// Answer: use ke sath kuki use undefined hai to ye equal ho jayega {} and isme baseURL find me undefined pr again value "http://localhost:3000"
// Guess: d) http://localhost:3000 | https://qa.app.com
// Actual: d) http://localhost:3000 | https://qa.app.com
// ✅/❌: ✅
// Check: kya Kaam 2 mein asli URL aaya? (agar default aaya toh pattern galat hai)

// =====================================================================
// (e) ⚠️ TRAP (sabse neeche, kyunki crash karega)
// =====================================================================
const reports = [{ suite: "smoke", passed: 10 }];
const regression = reports.find((r) => r.suite === "regression");
// before: const { passed } = regression;
const { passed = 0 } = regression ?? {};
console.log("e)", passed);

// (e1) Pehle run karo, crash dekho.
// Pehle yeh batao: `regression` ki value kya hai?
// Answer: undefined
// Guess (error ka naam + poora message): TypeError: Cannot destructure property 'passed' of 'regression' as it is undefined.
// Actual (error ka naam + poora message): TypeError: Cannot destructure property 'passed' of 'regression' as it is undefined.
// ✅/❌:  ✅
// Why: (message mein `'passed'` aur `'regression'` kya bata rahe hain?)
// reports object me regression suite ka object find kr raha hai and ye bta raha hai koi object nhi hai
// regression object me passed key ki value check ki jaa rahi hai

// (e2) Ab FIX karo: upar wali `const { passed } = regression;` line ko HI badlo (in place).
//   - purani line ke aage `// before:` laga ke rakh sakte ho
//   - crash nahi hona chahiye, aur report nahi mili toh `passed` = 0 aaye
//   - `reports` array ya `find` wali line mat badlo
// Fix Actual: e) 0
// ✅/❌:✅
