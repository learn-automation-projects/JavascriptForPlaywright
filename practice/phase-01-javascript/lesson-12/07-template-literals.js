// Lesson 1.12 - Step 7 TASK: Template literals (expression, traps, URL, selector, report)
// Run: node 07-template-literals.js
//
// Har part ka tareeka:
//   1) "Pehle yeh batao" ka answer likho (khaali mat chhodna)
//   2) Guess likho (run karne se PEHLE)
//   3) File run karo, Actual EXACT copy karo (khaali nahi)
//   4) ✅ ya ❌ lagao -> Guess se nahi, KAAM (spec) se milao
//   5) Answer mein ISI file ki values likho (demo ki nahi)

// =====================================================================
// (a) ${ } ke andar expression
// =====================================================================
const suite = "checkout";
const pass = 6;
const fail = 2;

console.log("a1)", `Suite ${suite.toUpperCase()} ran ${pass + fail} tests`);
console.log("a2)", `Status: ${fail === 0 ? "GREEN" : "RED"} | fail rate: ${(fail / (pass + fail)) * 100}%`);

// Pehle yeh batao: a2 mein ternary ka sawaal (fail === 0) true hai ya false? Isliye kaunsa word aayega?
// Answer: false isliye RED show hoga
// Guess:
// a1) Suite CHECKOUT ran 8 tests
// a2) Status: RED | fail rate: 25%
// Actual:
// a1) Suite CHECKOUT ran 8 tests
// a2) Status: RED | fail rate: 25%
// ✅/❌:✅

// =====================================================================
// (b) ⚠️ Chupchaap wale traps (crash nahi hoga, par output galat)
// =====================================================================
const config = { browser: "firefox", retries: 2 };
const browsers = ["chromium", "webkit"];

//before: console.log("b1)", `Config: ${config}`);
console.log("b1)", `Config: ${JSON.stringify(config)}`);
console.log("b2)", `Browsers: ${browsers}`);
console.log("b3)", "Running on ${config.browser}");

// Pehle yeh batao: b3 mein value kyun nahi bharegi? (ek line)
// Answer: kuki ye double quotes ke ander hai and usse vo text samjh raha hai
// Guess:
// b1) Config: [object Object]
// b2) Browsers: chromium,webkit
// b3) Running on ${config.browser}
// Actual:
// b1) Config: [object Object]
// b2) Browsers: chromium,webkit
// b3) Running on ${config.browser}
// ✅/❌:✅
// Fix (sirf likho, run ki zaroorat nahi): b1 mein config ko readable dikhane ke liye ${ } mein kya likhoge?
// Fix: JSON.stringify(config)

// =====================================================================
// (c) Khud likho: lamba -> chhota
// =====================================================================
const customer = "Riya";
const items = 3;
const amount = 1499;

const msgLong = "Customer " + customer + " has " + items + " items (Rs." + amount + ") in cart";

// Kaam: `const msgShort = ...` template literal se likho, jo msgLong ke BILKUL barabar ho
//       (koi + nahi, ek bhi space ya bracket idhar-udhar nahi)
// YOUR CODE:
const msgShort = `Customer ${customer} has ${items} items (Rs.${amount}) in cart`

// Code ke baad `//` hatao:
console.log("c1)", msgShort);
console.log("c2) same?", msgLong === msgShort);

// Guess:
// c1) Customer Riya has 3 items (Rs.1499) in cart
// c2) same? true
// Actual:
// c1) Customer Riya has 3 items (Rs.1499) in cart
// c2) same? true
// ✅/❌:✅

// =====================================================================
// (d) Khud likho: URL helper + selector
// =====================================================================
const baseURL = "https://qa.store.com";

// Kaam 1: arrow function `productUrl` likho jo (category, id) le aur URL lautaye.
//         productUrl("shoes", 55) ka output BILKUL yeh ho:
//         https://qa.store.com/shop/shoes/item/55
//         (baseURL variable use karo, "https://qa.store.com" dobara mat likho)
// Kaam 2: for loop (row = 1 se 2 tak) mein har row ka selector print karo, BILKUL is format mein:
//         d2) [data-testid="row-1"]
//         d2) [data-testid="row-2"]
// YOUR CODE:
const productUrl = (category, id) => `${baseURL}/shop/${category}/item/${id}`

// Code ke baad `//` hatao (Kaam 1):
console.log("d1)", productUrl("shoes", 55), "|", productUrl("bags", 7));

for (let i = 1; i < 3; i++) {
  console.log(`d2) [data-testid="row-${i}"]`);
}

// Pehle yeh batao: productUrl mein `return` likhna padega ya nahi? Kyun?
// Answer: return nahi likhna padega, kyunki arrow => ke baad { nahi hai. Tab jo bhi likha ho 
// (yahan template string), woh apne aap return hota hai.
// Guess:
// d1) https://qa.store.com/shop/shoes/item/55 | https://qa.store.com/shop/bags/item/7
// d2) [data-testid="row-1"]
// d2) [data-testid="row-2"]
// Actual:
// d1) https://qa.store.com/shop/shoes/item/55 | https://qa.store.com/shop/bags/item/7
// d2) [data-testid="row-1"]
// d2) [data-testid="row-2"]
// ✅/❌:✅

// =====================================================================
// (e) Khud likho: report (map + join)
// =====================================================================
const runs = [
  { name: "login", status: "pass", ms: 800 },
  { name: "payment", status: "fail", ms: 5200 },
  { name: "logout", status: "pass", ms: 300 },
];

// Kaam: `const report = ...` banao (map + join("\n")), jo print ho BILKUL is format mein:
//   login: PASS in 800ms
//   payment: FAIL in 5200ms
//   logout: PASS in 300ms
//   - status CAPITAL mein (runs mein small hai -> khud badlo, hard-code nahi)
//   - destructuring use karo: map(({ name, status, ms }) => ...)
// Phir ek summary line (template se), BILKUL is format mein:
//   e2) Total: 3 | Failed: 1
//   - 3 aur 1 hard-code NAHI (runs se nikaalo: length, filter)
// YOUR CODE:

const report = runs.map(({name, status, ms}) => `${name}: ${status.toUpperCase()} in ${ms}ms`).join("\n");

// Code ke baad `//` hatao (report wali lines):
console.log("e1)");
console.log(report);

console.log(`e2) Total: ${runs.length} | Failed: ${runs.filter(({status}) => (status === "fail")).length}`);

// Pehle yeh batao: join("\n") na lagao, sirf map ho, toh report kya hoga? (string ya array?)
// Answer: array aayega kuki map always array return karta hai
// Guess:
// e1)
// login: PASS in 800ms
// payment: FAIL in 5200ms
// logout: PASS in 300ms
// e2) Total: 3 | Failed: 1
// Actual:
// e1)
// login: PASS in 800ms
// payment: FAIL in 5200ms
// logout: PASS in 300ms
// e2) Total: 3 | Failed: 1
// ✅/❌: ✅

// =====================================================================
// (f) ⚠️ Multi-line aur spaces
// =====================================================================
const withN = "Step 1\nStep 2";
const withBacktick = `Step 1
  Step 2`;
console.log("f1) same?", withN === withBacktick);
console.log("f2) lengths:", withN.length, "|", withBacktick.length);

// Pehle yeh batao: dono dikhne mein 2 lines hain. Phir bhi same kyun nahi? Length mein kitna farq?
// Answer: kuki 1st me next line ke baad space nhi hai but backticks ke case me space bhi count hota hai iss liye
// Guess:
// f1) same? false
// f2) lengths: 13 | 15
// Actual:
// f1) same? false
// f2) lengths: 13 | 15
// ✅/❌:✅