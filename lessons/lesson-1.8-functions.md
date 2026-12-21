# Lesson 1.8 – Functions, parameters, `return`, arrow functions

> Phase 1A · Completed: 2026-11-17 · Practice files: `practice/phase-01-javascript/lesson-08/` (01–12)

**Function** = naam wala reusable step (🧑‍🍳 recipe). Ek baar likho, kai baar chalao. Login steps 20 tests mein copy nahi, ek `login()` mein.

---

## 1. Declaration vs call
```js
function printLoginSteps() { console.log("Open login page"); }   // DECLARATION: recipe likhi, kuch nahi chala
printLoginSteps();                                                // CALL: () → body chali
printLoginSteps;                                                  // ⚠️ () nahi → kuch nahi hota, error bhi nahi (silent bug)
```
Naam = verb + camelCase (`login`, `buildEmail`). `await page.reload;` (bina `()`) = test pass, reload kabhi hua hi nahi.

## 2. Parameters (blanks) vs arguments (values)
```js
function login(username, password) { ... }   // parameters = template ke blanks
login("admin", "Admin@123");                 // arguments = asli values
```
Match **position** se hota hai, naam se nahi → `login("Admin@123", "admin")` = swapped, koi error nahi. (Fix: object param → 1.12)

## 3. `return` 🎁 vs `console.log` 📢
- `console.log` = sirf screen pe **dikhata** hai. `return` = value caller ko **wapas deta** hai.
- Bina `return` → function `undefined` deta hai. (1.1 ka grey `undefined` = `console.log` ka return value)

## 4. Return value ko catch karo 🏏 (last step!)
```js
buildEmail("admin");                         // ❌ value lost
const adminEmail = buildEmail("admin");      // ✅ box mein rakho (fill + expect dono mein use)
console.log(`Email: ${buildEmail("qa")}`);   // ✅ ya seedha use
```

## 5. Default params + missing / extra args
```js
function openPage(path, browser = "chromium") { ... }
openPage("/login");            // browser = "chromium"
openPage();                    // path = undefined (no error)
openPage("/a", "webkit", "x"); // extra ignored
openPage("/home", null);       // ⚠️ "null": default SIRF undefined pe lagta hai (null/""/0 pe nahi)
```
`null` ko bhi default chahiye → andar `browser ?? "chromium"`.

## 6. Guard clauses + early `return` 🚪
```js
function validateAge(age) {
  if (age === undefined) { return "Age is required"; }   // guard: galat case jaldi bahar
  if (age < 18) { return "Too young"; }
  return "Allowed";                                      // happy path
}
```
`return` = exit door → neeche ki line nahi chalti (VS Code: "Unreachable code detected").
`!value` sirf tab jab `0`/`""` bhi galat ho (username). Age/price/count → `=== undefined`.
**Actual ≠ Expected → logic fix karo, test data nahi.**

## 7. Declaration vs expression (hoisting)
```js
add(2, 3);                                  // ✅ 5: declaration poori hoisted (printed book)
function add(a, b) { return a + b; }

multiply(2, 3);                             // ❌ ReferenceError: Cannot access 'multiply' before initialization (TDZ, 1.3)
const multiply = function (a, b) { return a * b; };
```
Rule: pehle function likho, phir call karo.

## 8. Arrow functions ➡️
```js
const add2 = (a, b) => { return a + b; };   // full form: { } → return ZAROORI
const add3 = (a, b) => a + b;               // short form: implicit return
const getEnv = () => "staging";             // 0 params → () zaroori
```
🚦 `=>` ke baad `{` dikha → "`return` kahan hai?" Nahi hai → `undefined`. (`;` ka isse koi lena-dena nahi)

## 9. Object return trap 🎁
```js
const bad  = (role) => { role: role };              // undefined ({ } = body)
const good = (role) => ({ role: role, active: true }); // ( ) mein pack → object
```
Node print: `{ role: 'viewer', active: true }` (braces ke andar spaces, single quotes).

## 10. Functions calling functions + callbacks ✉️
```js
const buildLoginUrl = (env) => `${getBaseUrl(env)}/login`;   // helper ke andar helper (switch + return, no break)

function runStep(name, stepFn) { console.log(`Step: ${name}`); stepFn(); }
runStep("Logout", doLogout);     // ✅ envelope diya → andar stepFn() pe chalega
runStep("Logout", doLogout());   // ❌ pehle hi chal gaya → undefined bheja → TypeError: stepFn is not a function
```
Arguments ki value call se **pehle** nikalti hai. **Callback** = function jo doosre function ko diya jaata hai, woh baad mein chalata hai.
🎭 `test("login works", async ({ page }) => { ... })` → 2nd argument ek arrow callback; Playwright khud call karta hai. (`async` → 1.15, `{ page }` → 1.12)

## 11. Pure vs side effects 🧼🌊
Pure = same input → same output + bahar kuch nahi badalta (`(a, b) => a + b`).
Side effect = bahar ka variable badalna, `console.log`, click, file/DB.
Data builders pure rakho (naya data return karo); shared variables → flaky tests.
(`this`, closures, scope → 1.9)

---

## ✅ Final Knowledge Check: Questions & Answers (4.75/5 + Bonus)

**Q1.** `getTitle` sirf `console.log` karta hai → (a) `Title of Home`, `Saved: undefined` (b) `return` nahi → `undefined` (c) **original** line badlo: `` return `Title of ${page}`; `` → sirf `Saved: Title of Home`. *(Maine copy function banaya tha; rule: original edit karo, purana `// before:` comment mein rakho.)*

**Q2.** `Asha (admin)`, `Ravi (viewer)`, `John (null)`, `undefined (viewer)`.

**Q3.** (a) `price = 0 → !0 = true → "Price missing"` ❌ (b) Fix logic: `if (price === undefined)` → `Price missing`, `10% off`, `No discount`, `No discount`.

**Q4.** (a) `10`, `undefined`, `{ value: 5 }`, `undefined` (b) `b` aur `d`: `=>` ke baad `{ }` = body, `return` nahi.

**Q5.** (a) `Hi`, `Hi` (b) `ReferenceError: Cannot access 'getEnv' before initialization` (c) *(Actual copy galat tha + why missing)*:
```
Hi
TypeError: fn is not a function
```
Why: `sayHi()` pehle chala → `Hi` → `console.log` returns `undefined` → `fn = undefined` → `fn()` crash. *(Line bottom pe nahi rakhi → Bonus kabhi run nahi hua.)*

**Bonus.** (a) Not pure: bahar ka `count` badalta hai (b) `` const buildUserEmail = (n) => `user${n}@test.com`; `` → `user3@test.com`.

**Habit:** Guess → Actual (screen se exact copy) → ✅/❌ → Why. Spec ke exact shabd follow karo ("is line", "bottom", "comment out").
