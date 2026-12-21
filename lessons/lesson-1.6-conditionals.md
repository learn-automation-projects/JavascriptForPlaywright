# Lesson 1.6 – Conditionals (`if/else`, `else if`, guard style, `switch`, ternary)

> Phase 1A · Completed: 2026-11-16 · Practice files: `practice/phase-01-javascript/lesson-06/` (01–08)

**Conditional** = code ko decision lena sikhana: "**Agar** login hua → Dashboard, **warna** → error message."
Condition apne aap `Boolean()` jaisa ban jaata hai (1.4 **truthy/falsy**), comparison likhna zaroori nahi.

---

## 1. `if` / `if-else`
```js
if (statusCode === 200) {
  console.log("PASS");
} else {
  console.log("FAIL");
}
const userName = "";
if (userName) { ... } else { console.log("Hello Guest"); }   // "" is falsy
```
Condition false + `else` nahi → block skip, code `if` ke neeche se aage chalta hai.
Playwright **test** ke andar `if` = code smell (test ka path har run mein same ho). `if` ki jagah: config/framework code.

## 2. `else if` chain: order matters
Upar se neeche check. **Pehli true condition** ka block chalta hai, baaki chain skip.
🏥 Hospital story: sabse serious pehle check karo → **badi/specific condition pehle**.
```js
if (loadTime >= 3000) {        // bigger first ✅
  console.log("Very slow");
} else if (loadTime >= 1000) {
  console.log("Slow");
} else {
  console.log("Fast");
}
```
⚠️ Ek test case pass karne ke liye numbers mat badlo, **order** badlo. Fix ke baad boundary values (`999`, `1000`, `2999`, `3000`) se test karo.
HTTP: `2xx` success · `3xx` redirect · `4xx` client error (404, 401) · `5xx` server error.

## 3. Conditions with operators
```js
if (role === "admin" && isActive)                          // both
if (browserName === "firefox" || browserName === "webkit") // any one
if (browserName === "firefox" || "webkit")                 // ❌ always true ("webkit" is truthy)
if (response.user?.role === "admin")                       // no crash on {}
```
Env variables hamesha **string**: `const isCI = process.env.CI === "true";` (`!"false"` → `false`).

## 4. Common bugs 🐛
| Bug | Problem | Fix |
|---|---|---|
| `if (x = 500)` | `=` value daalta hai → hamesha true, data bhi badal gaya | `===` (aur `const` → `TypeError: Assignment to constant variable.`) |
| `if (count)` jab `0` valid | `0` falsy → false alarm | `if (count === null \|\| count === undefined)` |
| `if (cartText)` with `"0"` | page text = string, `"0"` truthy | `const itemCount = Number(cartText); if (itemCount > 0)` |
| `response.user.role` | `TypeError: Cannot read properties of undefined (reading 'role')` | `response.user?.role ?? "No role"` |

**Error padhna:** `file.js:32:27` = line 32, column 27 · `^` = crash ki jagah · stack trace mein pehli line (aapki file) = kahan toota, agli = kisne call kiya.

## 5. Nested `if` vs guard style (preview, functions → 1.8)
🕴️ Bouncer: problem dikhe to **turant bahar** (`return;`), code flat rehta hai. `!` ko "**NAHI**" padho.
```js
function checkout(user) {        // user = placeholder, filled at call time
  if (!user) { console.log("Please log in"); return; }
  if (!user.isActive) { console.log("User is blocked"); return; }
  if (user.cartCount === 0) { console.log("Cart is empty"); return; }
  console.log("Go to payment");
}
checkout(null);                  // user = null
```
`return;` bhool gaye → agla check chalta hai → crash ya galat output (`"Welcome undefined"`).
Real-world: **fail fast** – `BASE_URL` missing ho to pehli line pe hi fail.

## 6. `switch`
```js
let baseURL;                     // let: value assigned later
switch (env) {
  case "dev":     baseURL = "http://localhost:3000"; break;
  case "staging": baseURL = "https://staging.example.com"; break;
  default:        baseURL = "http://localhost:3000";
}
```
- **Strict `===`**: `"404"` ≠ `404` → fix `switch (Number(statusText))` (data ko aate hi sahi type mein badlo).
- **`break` = brake 🚗**: na ho to **fall-through**: neeche ke cases **bina check kiye** chalte hain, **pehle `break` ya switch ke end tak**.
- Intentional fall-through: `case "admin": case "manager":` → same action.
- **Exact fixed values** → `switch` · **Ranges / comparisons** → `else if`.

## 7. Ternary vs `if/else`
- Ternary ✅: **2 options**, **value** chun ke `const` mein rakhni ho → `const workers = isCI ? 1 : 4;`
- `if/else` ✅: **kaam** karna (log/click/screenshot), 2+ options, multi-line branches.
- ❌ Nested ternary → `else if` chain. ❌ `passed ? console.log(...) : console.log(...)` → `if/else`.

---

## ✅ Final Knowledge Check: Questions & Answers (4.75/5 + Bonus)

**Q1.** `duration = 90`, chain `>= 10` before `>= 60`: (a) `Slow test 🐢` (b) Fix: `if (duration >= 60) … else if (duration >= 10) … else …` (c) `5` → `Fast test ⚡`.

**Q2.** (a) `headless = "false"` → `Headless mode` (non-empty string is truthy). (b) `"20" > "3"` → `Small` (string vs string → first character). (c) `if (statusCode = 200)` with `const` → `TypeError: Assignment to constant variable.`

**Q3.** (a) `env = "prod"` with missing `break` → `Live site`, `Test site` only (the `break` under `"staging"` stops it). *(I also wrote `Unknown`: fall-through stops at the first `break`.)* (b) `"qa"` → `Unknown`. (c) `switch ("8080")` vs `case 8080` → `No match` (strict `===`).

**Q4.** (a) `No user` (b) `Email missing` (c) `Welcome ravi@test.com` *(I wrote `Welcome: …`: copy output exactly, no extra colon)* (d) Without the 2nd `return;` → `Email missing` + `Welcome undefined` (no crash, wrong output).

**Q5.**
```js
const width = isMobile ? 375 : 1280;                 // (a)

const itemCount = Number(cartText);                  // (b)
if (itemCount > 0) {                                 // safer than === 0 (NaN case)
  console.log("Cart has items");
} else {
  console.log("Cart is empty");
}
```
(c) (i) role values → `switch` (ii) response-time ranges → `else if`.

**Bonus.** `passRate = 75` → `"Review"`. Rewrite (`let`, because the value is reassigned later; log once after the chain):
```js
let label = "Block";
if (passRate >= 90) {
  label = "Release";
} else if (passRate >= 70) {
  label = "Review";
}
console.log(label);
```

**Habit:** har line pe ungli rakh ke trace karo, koi `if` / `return` / `break` skip mat karo.
