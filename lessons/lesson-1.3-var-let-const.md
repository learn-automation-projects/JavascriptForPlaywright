# Lesson 1.3 – Variables: `var`, `let`, `const`

> Phase 1A · Completed: 2026-11-15 · Practice files: `practice/phase-01-javascript/lesson-03/`

---

## 1. `const` vs `let`
Variable = naam ka label laga dabba.

| Keyword | Matlab | Automation example |
|---|---|---|
| `const` | Ek baar assign, dobara `=` nahi | `const baseUrl = "https://staging.myapp.com"` |
| `let` | Reassign kar sakte ho | `let retryCount = 0; retryCount = retryCount + 1` |
| `var` | Purana tareeka, use nahi karna | Sirf purane code mein padhne ke liye |

`const` ko dobara `=` → `TypeError: Assignment to constant variable.` → crash → exit code 1.
TypeScript ye run se pehle pakadta hai: `TS2588`. `baseUrl` const = galti se prod pe test nahi chalega.

## 2. Reassignment vs Mutation
| Shabd | Matlab | `const` allow? |
|---|---|---|
| **Reassignment** | Naam ko naya value/object dena (`user = {...}`) | ❌ |
| **Mutation** | Usi object ke andar badalna (`user.role = "admin"`, `arr.push()`) | ✅ |

Ghar ka **address** fix (const), andar ka **furniture** badal sakte ho.
Shared `const testUser` ko ek test mutate kare → doosre test ko badla data → **flaky test**. Fix: har test ka apna naya object (fixtures, aage).

## 3. Scope: block vs function
| Keyword | Scope | `{ }` ke bahar? |
|---|---|---|
| `let`, `const` | **Block** (`if`, `for` ke `{ }`) | ❌ `ReferenceError` |
| `var` | **Function** | ✅ Leak ho jaata hai (function ke bahar nahi) |

```js
var currentPage = "login";
if (true) { var currentPage = "dashboard"; }
console.log(currentPage);   // "dashboard": outer value chupchaap overwrite
```
Interview line: *"`var` is function-scoped, `let` and `const` are block-scoped."*

## 4. Hoisting aur TDZ
- **Hoisting:** chalane se pehle JS saare declarations memory mein register kar leta hai.
- `var` → pehle use kiya to `undefined` (chup, bug chhupata hai).
- `let`/`const` bhi hoist hote hain, lekin declaration line tak **TDZ** mein → `ReferenceError`.
- **Declaration** = naam register (`let x`), **Initialization** = pehli value (`= 5`).
- **Fail fast:** error sahi line pe turant aaye, yahi debugging ke liye best.

## 5. Redeclare aur `const` bina value
```js
var browser = "chromium"; var browser = "firefox";   // no error (bad!)
let retries = 2; let retries = 3;   // SyntaxError: Identifier 'retries' has already been declared
const maxTimeout;                   // SyntaxError: Missing initializer in const declaration
```

## 6. 3 error types (pehla shabd padho)
| Error | Simple matlab | Upar ki lines chali? |
|---|---|---|
| `SyntaxError` | Code galat likha (grammar). File chalti hi nahi | ❌ Nahi |
| `ReferenceError` | Naam nahi mila / TDZ | ✅ Haan |
| `TypeError` | Naam mila, kaam allowed nahi | ✅ Haan |

Manual tester analogy: test case document hi corrupt → ek bhi step nahi (Syntax). Step 5 fail → step 1–4 ho chuke (Reference/Type).
`SyntaxError` ke stack trace mein apni file ki `at ...` line nahi hoti: file:line **sabse upar** milti hai.
Playwright mein common: `TypeError: Cannot read properties of undefined` (value thi hi nahi, phir `.click()`).

| Message | Root cause |
|---|---|
| `Cannot access 'x' before initialization` | Declared hai, TDZ mein use kiya (line order) |
| `x is not defined` | Declare hi nahi / scope ke bahar |

## 7. Golden rule
Sawaal: *"Kya is naam pe kabhi dobara `=` lagega?"*
- Nahi → **`const`** (default). `testData` object (andar badalna) aur `const page = await browser.newPage()` bhi const.
- Haan → **`let`** (counter, retry, loop).
- **`var` kabhi nahi.**

`var` kam error deta hai = bug chhupata hai. Error dost hai.

---

## ✅ Final Knowledge Check: Questions & Answers (4.75/5 + Bonus)

**Q1. `var`, `let`, `const` mein 3 farak.**
- Scope: `var` function-scoped, `let`/`const` block-scoped.
- Declaration se pehle use: `var` → `undefined`, `let`/`const` → `ReferenceError` (TDZ).
- Redeclare: `var` ho jaata hai, `let`/`const` → `SyntaxError`.
- (Extra) `const` reassign nahi hota, `var`/`let` ho jaate hain.

**Q2. Hoisting aur TDZ?**
Hoisting: execution se pehle declarations memory mein register hote hain. TDZ: woh time jab `let`/`const` declare hone se pehle access nahi ho sakte. `let`/`const` bhi hoist hote hain, lekin TDZ ki wajah se pehle access nahi kar sakte.

**Q3.** `config.retries = 2` ✅ chalega (**mutation**, same object). `config = {...}` ❌ `TypeError: Assignment to constant variable.` (**reassignment**).

**Q4.** Output: `pending`, `5`. Block wala `let status` alag variable tha jo block ke bahar khatam. `var resultCount` leak hua.

**Q5. Root causes**
- (a) `TypeError: Assignment to constant variable.` → const ko dobara assign kiya.
- (b) `Cannot access 'x' before initialization` → `let`/`const` ko declaration se pehle use kiya (TDZ).
- (c) `x is not defined` → declare hi nahi kiya, ya scope ke bahar use kiya.
- (d) `Identifier 'x' has already been declared` → same scope mein `let`/`const` se same naam dobara declare.

**Bonus.** (a) `var baseUrl` → `const`, `var attempt` → `let`. (b1) Test B ko `admin` milega. (b2) Error nahi aaya kyunki ye mutation hai, `const` sirf reassignment rokta hai. Order badla to result badla = flaky test.
