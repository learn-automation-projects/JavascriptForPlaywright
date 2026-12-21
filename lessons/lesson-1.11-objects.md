# Lesson 1.11 – Objects & object methods

> Phase 1A · Completed: 2026-11-21 · Practice files: `practice/phase-01-javascript/lesson-11/` (01–13, + `12-revision-playwright.js`)

**Object** = test-user ka profile card: har value ka ek **naam (key)**. `{ key: value }`
🏠 Variable mein object **khud nahi**, uska **address (reference)** hota hai.

---

## 1. Basics + missing key
```js
const user = { email: "qa@test.com", role: "viewer", tags: ["smoke"] };
user.email;            // "qa@test.com"
user.phone;            // undefined (error NAHI)
user.Email;            // undefined (key case-sensitive)
user.address?.city;    // undefined (safe)
user.address.city;     // ❌ TypeError: Cannot read properties of undefined (reading 'city')
```

## 2. Dot vs bracket
| Likha | JS kaunsi key dhoondhta hai |
|---|---|
| `obj.field` / `obj["field"]` | literally `"field"` |
| `obj[field]` | variable `field` ki **value** |

Bracket zaroori: key **variable** mein (`config[env]`), ya key mein `-`/space (`headers["Content-Type"]`).
⚠️ `headers.Content-Type` → minus samjha → `ReferenceError: Type is not defined`.
Default: `timeouts[suite] ?? 10000`. Rule **har** case pe lagao, sirf missing wale pe nahi.

## 3. Add / update / delete + key check
- `obj.k = v` → key nahi thi → **add** (end mein). Thi → **update** (jagah wahi).
- `delete obj.k` → key + value hata do.
- `const` object andar se badal sakta hai (mutation). `obj = {...}` → `TypeError: Assignment to constant variable.`
- `undefined` = key nahi **ya** value `undefined`. Pakka check → `Object.hasOwn(obj, "k")`.
- `"k" in obj` built-in toolbox (`toString`, `constructor`...) bhi ginta hai → `"constructor" in {}` → `true` ⚠️.

## 4. Nested + array of objects
```js
config[env].baseURL;                                     // left se right padho
users.find((u) => u.role === "admin");                   // pehla OBJECT ya undefined
users.filter((u) => u.loginCount >= 3).map((u) => u.name); // array
users.find((u) => u.role === "manager")?.name ?? "no-user";
```
Node 2 level ke baad `[Object]` dikhata hai (data hai, print chhota).

## 5. Shorthand
| Short | Lamba |
|---|---|
| `{ email, password }` | `{ email: email, password: password }` (variable exist hona chahiye, warna `ReferenceError`) |
| `{ open() {...} }` | `{ open: function () {...} }`. `obj.open` = function khud, `obj.open()` = call |
| `{ [field]: v }` | key = `field` ki **value** (`{ field: v }` → key `"field"`) |

## 6. keys / values / entries
```js
Object.keys(obj);      // [ 'chromium', 'firefox' ]
Object.values(obj);    // [ 10, 6 ]
Object.entries(obj);   // [ [ 'chromium', 10 ], [ 'firefox', 6 ] ]
Object.keys(obj).length;   // ginti (obj.length → undefined)
for (const [name, n] of Object.entries(obj)) { ... }   // key + value saath
for (const key in obj) { obj[key] }                    // 1.7: sirf key milti hai
Object.fromEntries(entries);                           // ulta: array → object
```
Teeno **naya array** dete hain, toh 1.10 ke `includes/filter/reduce` chalte hain.

## 7. Reference vs value 🏠
| | Primitive (`5`, `"dev"`) | Object / array |
|---|---|---|
| Variable mein | value | **address** |
| `b = a` | copy | same object |
| `===` / `==` | value compare | **address** compare |

`[1] === [1]` → `false` (2 naye ghar). `{ a: 1 } == { a: 1 }` → `false` (type same, koi conversion nahi).
`sort` same array return karta hai → `expected === pagePrices` → `true` (1.10 trap).

## 8. Function + mutation trap
- Object bheja → function ko **address** mila. `param.k = ...` → **original badla**.
- `param = {...}` → sirf function ka variable badla, original safe.
- Shared test data mutate → doosra test fail → **flaky**. Fix: function **naya object** return kare (`return { ...user, role: "admin" }`).

## 9. Content compare
| Tareeka | Kamzori |
|---|---|
| `a.join() === b.join()` | type/comma kho jaata hai (`[1,2]` = `["1","2"]`) |
| `JSON.stringify(a) === JSON.stringify(b)` | key order alag → `false` |
| deep equal (`toEqual`, `util.isDeepStrictEqual`) | ✅ order nahi, type + nested sab check |

🎭 Primitive → `toBe`. Object/array → `toEqual`.

## 10. Shallow copy
```js
{ ...defaultUser, role: "admin" }          // copy + override (baad wali key jeet-ti)
{ role: "admin", ...defaultUser }          // ⚠️ viewer wapas
Object.assign({}, a, b)                    // purana tareeka, same kaam. Pehla arg {} warna original badle
const createUser = (o) => ({ ...defaultUser, ...o });   // data factory
```
⚠️ **Shallow:** nested objects/arrays **shared** (`copy.viewport === base.viewport` → `true`).

## 11. Deep copy + freeze
- `structuredClone(obj)` → har level naya. Functions/methods → `DataCloneError`.
- `Object.freeze(obj)` → pehli level lock, badlav **chupchaap ignore** (strict mode mein `TypeError`). **Shallow**: nested khula.

| Copy | Pehli level | Nested | Functions |
|---|---|---|---|
| `b = a` | same | same | – |
| `{ ...a }` | naya | **shared** | ✅ |
| `structuredClone(a)` | naya | **naya** | ❌ error |

🎭 Golden rule: shared fixture/test data ko kabhi mutate mat karo. Pehle copy (`{...}` / `structuredClone`).

---

## ✅ Final Knowledge Check: Questions & Answers (4/5 + Bonus ✅)

**Q1.** `undefined | https://staging.app.com`, `no-url`, `undefined | true | false`. `envUrls.env` → key `"env"`, `envUrls[env]` → key `"staging"`. `video` key hai (value `undefined`) → `hasOwn` `true`.

**Q2.** `3`, `{ status: 'failed', field: 'x' }` (**2 keys**: computed `status` + literal `field`). (c) `for (const [browser, status] of Object.entries(resultsByBrowser)) if (status === "failed") console.log(...)` → `firefox`, `webkit`.

**Q3.** `5 | false | true`, `false | false`. *(Corrected: "kitne ghar?" → **1**; ✅ mark missing tha.)* Number = independent copy; `cfgA`/`cfgB` same reference. `[5] === [5]` → 2 naye arrays, `===` reference compare karta hai.

**Q4.** Original: `admin | true` (naya object **nahi** bana). *(Corrected)* Fix = andar ki ek line: `return { ...user, role: "admin" };` → `viewer | false` **aur** `adminUser.role` = `admin`. Learner ne signature badal ke `value` param + `"viewer"` pass kiya → output match, par `adminUser` viewer hi raha (function ka kaam toota). Why: shared object mutate → doosre tests flaky.

**Q5.** (a) `chromium | 375 | true` *(Corrected: spread ne **1** naya object banaya, viewport nahi)*: primitive copy, nested reference shared. (b) `const tabletUse = structuredClone(baseUse);` → `375 | 800 | false`. (c) `3 | 1`: freeze shallow.

**Bonus.** `createProfile = (o) => ({ ...structuredClone(defaultProfile), ...o })` → `B1) { name: 'Asha', prefs: { theme: 'dark' } }`, `light | light`, `true | false`. Compare → `toEqual` (alag objects, `toBe` reference pe fail).

**Habit:** "Pehle yeh batao" line pehle → Guess → Actual (exact, khaali nahi) → ✅/❌ → Why apne shabdon mein. Spec ka **poora kaam** check karo, sirf print hone wali value nahi.
