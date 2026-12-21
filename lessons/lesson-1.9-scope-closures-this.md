# Lesson 1.9 – Scope, closures, `this` basics

> Phase 1A · Completed: 2026-11-18 · Practice files: `practice/phase-01-javascript/lesson-09/` (01–13)

**Scope** = variable kahan dikhta hai. 🏠 Ghar: aangan (global), kamra (function), almaari (block `{ }`).
🪟 Window rule: andar se bahar dikhta hai, bahar se andar nahi.

---

## 1. Teen scopes + scope chain
```js
const env = "staging";                 // global
function runTest(name) {               // function scope
  const browser = "chromium";
  function logStep(step) {             // kamre ke andar kamra
    console.log(`[${env}] [${browser}] ${name} -> ${step}`);
  }
}
```
Lookup: apna kamra → ek level bahar → … → global → nahi mila = `ReferenceError: x is not defined`.
**Lexical scope:** function ka scope = woh **kahan LIKHA** gaya. Function apne andar ke `if { let x }` ko bhi nahi dekh sakta.

## 2. Shadowing + `let` bhoolna
```js
const role = "admin";
function a() { const role = "viewer"; }   // naya variable, bahar wala safe (shadowing)
let attempts = 0;
function b() { attempts = 5; }             // ⚠️ no let → bahar wala BADAL gaya
```

## 3. `var` inside a function
`var` almaari (block) ignore karta hai, kamre (function) ki deewar pe rukta hai.
`if` nahi chala → `var` hoisted hai, value `undefined` (error nahi). Function ke bahar → `ReferenceError`.

## 4. Global variable = shared fridge 🧊
File-level `let` ko har test badal sakta hai → **order-dependent / flaky** tests.
**Rule:** test ka data test ke andar (`const` inside `test(...)` callback). Har test independent.

## 5. Closure = function + backpack 🎒
```js
function createCounter() {        // OUTER: har createCounter() call = naya backpack
  let count = 0;                  // yaad rakhni wali cheez → outer
  return function () {            // INNER: har next() pe chalta hai
    count = count + 1;            // har call ka kaam → inner
    return count;
  };
}
const next = createCounter();     // next = inner function (outer khatam, backpack zinda)
next(); next();                   // 1, 2  (next() createCounter ko dobara NAHI chalata)
createCounter()();                // naya backpack → 1
```
Closure = function jo apne **banne ki jagah** ke variables yaad rakhta hai, outer function khatam hone ke baad bhi.
`count` bahar se `ReferenceError` → **private** (locked backpack 🔒, change sirf `next()` se).
⚠️ Counter inner ke andar rakha → har call pe reset → `user_1, user_1, user_1` → "Email already exists".

🎭 Use: unique data generator (`admin_1@example.com`), configured API client (`baseUrl`/`token` backpack mein), step logger. Fixtures (Phase 3) = "configured cheez deta hai". Parallel workers ke liye counter + timestamp/faker.

## 6. `setTimeout` + `var` vs `let` loop 🪤
`setTimeout(cb, 0)` = callback side mein rakho, saara normal code khatam hone ke **baad** chalao (🍽️ waiter ka bill).
```js
for (var i = 1; i <= 3; i++) setTimeout(() => console.log(i), 0);  // 4 4 4
for (let j = 1; j <= 3; j++) setTimeout(() => console.log(j), 0);  // 1 2 3
```
- `var`: **ek** `i` (whiteboard) → callbacks baad mein chale → loop `i = 4` pe ruka (`4 <= 3` false) → sab `4`.
- `let`: har round **naya** `j` (sticky note 🗒️) → har callback apna number rakhta hai.
- Callback variable ki **photo nahi leta**, chalte waqt dekhta hai. Normal code mein crash → "baad wale" callbacks kabhi nahi chalte.
**Rule:** loops mein `let`, `var` kabhi nahi.

## 7. `this` 👉 "main" wala shabd
Normal `function` method mein: `this` = call ke waqt **DOT se pehle kaun**.
```js
const user = { name: "Asha", greet: function () { return this.name; } };
user.greet();                      // Asha
const viewer = { name: "Ravi", greet: user.greet };
viewer.greet();                    // Ravi (same function, alag caller)
// method mein sirf `name` likha → ReferenceError (property ≠ variable) → this.name likho
```

## 8. Callback mein `this` kho jaata hai
```js
const g = user.greet; g();         // dot nahi → undefined
runStep(user.greet);               // ❌ andar stepFn() bina dot → undefined
runStep(() => user.greet());       // ✅ arrow wrapper: andar dot ke saath call
```
(Ya `.bind(user)` → 1.19.) Real life: `setTimeout(obj.m)`, `test.step("x", loginPage.login)` → `() => loginPage.login()`.

## 9. Arrow ka apna `this` nahi 🙃
Arrow `this` **bahar wale FUNCTION** se udhaar leta hai (kahan likha gaya). Object `{ }` kamra nahi hai.
```js
const u = { name: "Asha", show: () => this };          // {} (file top ka this) ❌ method mat banao
const page = {
  name: "LoginPage",
  openLater: function () {                              // normal method → this = page
    setTimeout(() => console.log(this.name), 0);        // ✅ arrow callback → LoginPage
  },
};
```
| | `this` kahan se? |
|---|---|
| Normal function | kaise **CALL** hua (dot se pehle kaun) → methods ✅ |
| Arrow | kahan **LIKHA** gaya (bahar wala function) → method ke andar callbacks ✅ |

🎭 Page Object (Phase 4): `this.page.click(...)`, callbacks arrow mein.

---

## ✅ Final Knowledge Check: Questions & Answers (4.75/5 + Bonus ½)

**Q1.** (a) `qa / firefox` (b) `env` → `runSuite` mein nahi → bahar → global mein mila → `"qa"` *(value likhna reh gaya)* (c) `ReferenceError: note is not defined`: `let` block scope, sirf `if` ke andar. Trap uncomment → Q4 callbacks print nahi hue (crash pehle).

**Q2.** `webkit`, `chromium`, `firefox`, `firefox`. `setupA` ne naya `let` banaya (global safe); `setupB` ne bina `let` ke global badla.

**Q3.** (a)
```js
function createIdGenerator(prefix) {
  let counter = 0;
  return function () { counter += 1; return `${prefix}-${counter}`; };
}
```
→ `ORD-1`, `ORD-2`, `INV-1` (b) *(Corrected)* `createIdGenerator("INV")` alag **outer** call → naya backpack → apna `counter = 0`. (Inner call `nextInvoice()` counter nahi banata.)

**Q4.** `Loops done`, `var k = 2`, `var k = 2`, `let m = 0`, `let m = 1`. Ek `k`, loop `2` pe ruka, callbacks baad mein.

**Q5.** `Normal: Asha`, `Arrow: undefined`, `Normal: undefined`. (b) Arrow → bahar ka `this` → koi function nahi → `{}`. (c) `showFn()` mein dot nahi → `this` ≠ `cart`.

**Bonus.** `Login with undefined`, `Signup with new_user@example.com`. Login test signup pe depend karta hai. *(Corrected fix:)* global **nahi**: har test independent, apna data khud banaye (`const` test ke andar / pehle se bana test user / `beforeEach`, fixtures → Phase 3).

**Habit:** Guess → Actual (screen se exact) → ✅/❌ → Why (facts jodo, kahani copy nahi). Counter **outer call** pe banta hai.
