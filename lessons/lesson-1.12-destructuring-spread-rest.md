# Lesson 1.12 – Destructuring, spread, rest, template literals, other ES6+

> Phase 1A · Completed: 2026-11-24 · Practice files: `practice/phase-01-javascript/lesson-12/` (01–10 + demo files, `00-short-vs-long-all.js` = 35 long vs short patterns)

📦 Delivery box aaya hai:
- **Destructuring** = box kholo, har cheez pe label lagao.
- **Spread `...`** = saara saamaan table pe faila do (**dene** wali jagah).
- **Rest `...`** = jo bacha, "baaki sab" ek thaile mein (**lene** wali jagah).
- **Template literal** = form, khaali jagah `${}` mein value.

---

## 1. Object destructuring
```js
const user = { email: "qa@test.com", role: "admin" };
const email = user.email;                    // LONG
const { email, role } = user;                // SHORT (naam = key)
const { role: userRole } = user;             // rename (colon = ke LEFT → rename)
const { theme = "light" } = user;            // default
```
- Default sirf **`undefined`** pe lagta hai. `0`, `false`, `null` pe **nahi** (`??` `null` pe bhi lagta hai).
- Default se original object mein **key nahi judti** (`Object.hasOwn` → `false`). Destructuring original ko **nahi badalta**.
- Colon ka matlab side se: `=` ke **left** → rename, `{ }` banate waqt (right) → `key: value`.

## 2. Nested + trap
```js
const { use: { baseURL } } = config;              // `use` sirf RAASTA, variable nahi (use → ReferenceError)
const { use: { viewport } = {} } = config;        // `use` missing → crash nahi
const { a } = obj ?? {};                          // obj khud undefined ho sakta hai
```
⚠️ `const { use: { baseURL } } = {}` → `TypeError: Cannot read properties of undefined (reading 'baseURL')`.
⚠️ `const { x } = undefined` → `TypeError: Cannot destructure property 'x' of 'undefined' as it is undefined.`

## 3. Array destructuring (position se)
```js
const [first, second] = ["login", "cart"];
const [, , third] = list;                 // khaali comma = SKIP
const [a, b = "edge"] = ["chromium"];     // default
[a, b] = [b, a];                          // swap (let chahiye; pichli line pe ;)
for (const [key, value] of Object.entries(obj)) { }
const [status, body] = fakeGet("/api");   // function 2 cheezein lautaye
```
⚠️ Object pe `[ ]` → `TypeError: x is not iterable`.

| | Object `{ }` | Array `[ ]` |
|---|---|---|
| Kaise | naam (key) se | position se |
| Skip | key likho hi mat | khaali comma |
| Galat cheez pe | `undefined` pe Cannot destructure | object pe not iterable |

## 4. Params destructuring (fixtures)
```js
function login({ email, password }) { }            // naam se, order matter nahi
function open({ url, retries = 2 } = {}) { }      // param default + poora `= {}`
users.map(({ name }) => name);                    // arrow mein ( ) ZAROORI
test("...", ({ page, baseURL }) => { page.goto(`${baseURL}/login`); });
```
- `test(title, callback)` → Playwright `callback(fixtures)` call karta hai → `({ page })` fixtures object se `page` nikaalta hai.
- Fixture naam galat (`{ pagee }`) → `undefined` → `TypeError: Cannot read properties of undefined (reading 'goto')`.
- `{ name } => name` → `SyntaxError: Malformed arrow function parameter list`.
- Destructured object/array = **same reference** (andar badla → original badla; reassign → nahi).

## 5. Spread `...` (dena / kholna)
```js
[...a, ...b]                     // merge, naya array
Math.max(...times)               // Math.max(times) → NaN
[...(extra ?? [])]               // array spread undefined pe → x is not iterable
{ ...base, ...undefined }        // object spread undefined pe → safe
{ ...defaults, ...overrides }    // baad wali key jeet-ti
{ ...a, viewport: { ...a.viewport, width: 375 } }   // nested override (andar bhi spread, warna height gayab)
const buildUser = (o = {}) => ({ ...defaultUser, ...o });   // data factory
```
⚠️ Shallow: nested objects shared rehte hain.

## 6. Rest `...` (lena / thaila)
```js
function sum(...numbers) { }              // hamesha ARRAY, kuch na bhejo → []
const { password, ...safeUser } = user;   // secrets hatao, original safe
const [first, ...others] = steps;         // khaali → [] / {}  (kabhi undefined nahi)
```
- Rest **aakhri** hona chahiye: `SyntaxError: Rest parameter must be last formal parameter` / `Rest element must be last element`.
- **Pehchaan:** `=` ke right / function **call** → SPREAD. `=` ke left / function **definition** → REST.
- `countFailures(...["fail", "pass"])` → call pe spread kholta hai, andar rest wapas `["fail", "pass"]` bharta hai.
- ⚠️ `filter((fail) => fail)` → param ka naam value nahi check karta; har non-empty string truthy. Sahi: `filter((s) => s === "fail").length`.

## 7. Template literals
```js
`Test ${name}: ${passed}/${total}`             // + jodne ka chhota roop
`${total - passed}` `${name.toUpperCase()}` `${ok ? "PASS" : "FAIL"}` `${fn(x)}` `${env ?? "dev"}`
`${baseURL}/api/users/${id}`                   // URL
`[data-testid="${id}"]`                        // selector (andar " seedha, \" nahi)
results.map(({ name }) => `- ${name}`).join("\n")   // report
```
- `${ }` mein **value dene wali** cheez (expression). `if`/`for` nahi → ternary.
- ⚠️ Object → `[object Object]` (fix `JSON.stringify`). Array → `a,b` (fix `.join(" | ")`).
- ⚠️ `"${x}"` / `'${x}'` → text hi rehta hai, koi error nahi. Sirf **backtick**.
- Multi-line: Enter = new line, andar ke **spaces bhi string mein** (`length` badhti hai).
- `map` → **array**, `join` → **string**. `encodeURIComponent` (space → `%20`), tagged template `` tag`...` `` (sirf naam).

## 8. ES6+ tour
| Feature | Example | Note |
|---|---|---|
| `**` | `2 ** 3` → 8, `100 * 2 ** attempt` | `Math.pow` ka chhota |
| `_` in number | `30_000` | sirf code mein; `Number("30_000")` → NaN |
| `Number.isNaN` | `Number.isNaN("abc")` → false | `isNaN("abc")` → true (coercion) |
| `includes` / `startsWith` / `endsWith` | `url.toLowerCase().includes("/cart")` | case-sensitive; `indexOf !== -1` ka chhota |
| `padStart` / `padEnd` / `repeat` | `String(7).padStart(3, "0")` → `"007"` | string pe chalta hai → pehle `String()` |
| `trim` / `trimStart` / `trimEnd` | `"  a  ".trim()` | |
| `replace` vs `replaceAll` | `"1,49,999".replaceAll(",", "")` | `replace` sirf pehla |
| array `includes` | `[NaN].includes(NaN)` → true | `indexOf(NaN)` → -1 |
| `Array.from` | ``Array.from({ length: 3 }, (_, i) => `user${i + 1}`)`` | `_` = param chahiye nahi |
| `flat` | `[[1], [2, [3]]].flat()` → `[1, 2, [3]]` | sirf 1 level; `flat(Infinity)` sab |

Price pattern: `Number(text.trim().replace("Rs.", "").replaceAll(",", ""))` → `typeof` **number** (bina `Number` string rehta, `+ 1` jud jaata).

**Coming later:** `import`/`export` (1.13) · `async`/`await` (1.15) · `Map`/`Set` (1.17) · `class` (1.19)

🛠 VS Code tip: suggestions mein naye methods nahi dikhte the → `D:\Playwright\jsconfig.json` (`"target": "ES2021"`) + **TypeScript: Restart TS Server**. List kholne ke liye `Ctrl + Space`.

---

## ✅ Final Knowledge Check: Questions & Answers (4.5/5 + Bonus ✅)

**Q1.** `firefox | 0 | null | on`, `false`. Default sirf `undefined` pe (0 aur null pe nahi). Default lagne se `settings` mein `trace` key **nahi** judi → destructuring mutate nahi karta.

**Q2.** ``test("...", ({ page, baseURL }) => { page.goto(`${baseURL}/cart`); })`` → `page.goto -> https://qa.shop.com/cart`. `{ pages }` → `undefined`. *(Note: learner ne extra `pages` bhi destructure kiya, spec "SIRF page aur baseURL" tha.)*

**Q3.** `{ ...baseConfig, retries: 1, use: { ...baseConfig.use, viewport: { ...baseConfig.use.viewport, width: 375 } } }` → `{"retries":1,"use":{"headless":true,"viewport":{"width":375,"height":720}}}`, `base safe? 0 1280`. `...` 3 baar, teeno SPREAD.

**Q4.** `login | search | [ 'pay', 'logout' ]` (`, ,` = 2nd **skip**). ``failSummary = (suite, ...statuses) => `${suite}: ${statuses.filter((s) => s === "fail").length} failed` `` → `smoke: 2 failed | api: 0 failed`. *(Corrected: `failSummary("api")` mein `statuses` = **`[]`**, `0` nahi. Value vs ginti.)*

**Q5.** `` `ORD-${String(orderNo).padStart(4, "0")}` ``, `titleOnPage.toLowerCase().includes("confirmed")`, `Number(amountOnPage.replace("Rs.", "").replaceAll(",", ""))` → `ORD-0007 | true | 102500 | number`. *(Learner ne `trim().toLowerCase().endsWith(...)` likha, chal gaya; "hai?" ke liye `includes` behtar.)* Bina `Number` → `typeof` string.

**Bonus.** `const { use: { baseURL } } = { retries: 2 }` → `TypeError: Cannot read properties of undefined (reading 'baseURL')`. Fix: `const { use: { baseURL } = {} } = brokenConfig;` → `undefined`.

**Habit:** ✅ se pehle 2 check: Guess = Actual **aur** Actual = Expected/spec. "Pehle yeh batao" mein **value** likho (`[]`, `["fail", "pass"]`), "array banega" jaisa adhoora nahi.
