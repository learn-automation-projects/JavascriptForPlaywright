# Lesson 1.12 – Lesson Plan (kya seekhenge)

> **Topic:** Destructuring, spread, rest, template literals, other ES6+ features
> **Folder:** `practice/phase-01-javascript/lesson-12/` · Run: `node <file>`
> **Flow har step mein:** demo → doubts → task (Guess / Actual / ✅ / Why) → review → doubts

📦 **Ek line mein poora lesson:** delivery box aaya hai.
- **Destructuring** = box kholo, har cheez nikaal ke uspe label lagao.
- **Spread `...`** = box ka saara saamaan table pe faila do.
- **Rest `...`** = jo bacha, "baaki sab" ek thaile mein daal do.
- **Template literal** = ek form jisme khaali jagah `${}` mein value bhar do.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | Object destructuring: basic, rename, default | `const { role } = user`, `{ role: userRole }`, `= "viewer"` (sirf `undefined` pe) | `const { baseURL, timeout = 30000 } = config` | `01-object-destructuring.js` |
| 2 | Nested destructuring + `undefined` trap | Andar ke object se seedha nikaalna, aur `TypeError: Cannot destructure...` kab aata hai | `const { use: { viewport } } = config` | `02-nested-destructuring-trap.js` |
| 3 | Array destructuring | Position se nikaalna, skip `[, second]`, default, swap, `[key, value]` in `for..of` | `const [response] = await Promise.all(...)` (sirf preview) | `03-array-destructuring.js` |
| 4 | Destructuring in function parameters | `function login({ email, password })`, params mein default | `test("...", async ({ page, request }) => {})` (fixtures ek object se nikalte hain) | `04-params-destructuring.js` |
| 5 | Spread `...` (deeper) | Array copy/merge, `Math.max(...prices)`, `{ ...defaults, ...overrides }`, shallow yaad | Data factory `buildUser({ role: "admin" })`, headers merge | `05-spread.js` |
| 6 | Rest `...` + spread vs rest | `sum(...numbers)`, `const { password, ...safeUser } = user`, `[first, ...others]`; position se pehchaano kaunsa hai | Log karne se pehle password hatana | `06-rest.js` |
| 7 | Template literals (deeper) | `${}` mein expression, multi-line, URL / selector / log message banana, tagged template (sirf naam) | `` `${baseURL}/api/users/${id}` ``, report messages | `07-template-literals.js` |
| 8 | Other ES6+ tour (light) | `**`, `1_000_000`, `includes`/`startsWith`/`padStart`/`trim`, `Number.isNaN` vs `isNaN`, `Array.from`/`flat` + "already seekha" checklist | Text checks, IDs banana, data clean karna | `08-es6-tour.js` |
| – | Revision (Playwright examples) | Har concept ek framework scenario mein (fake `page`/`response`) | Poora framework feel | `09-revision-playwright.js` |
| – | Knowledge check | 5 sawaal + optional bonus | – | `10-knowledgeCheck.js` |

> Demo files ka naam `NN-demo-*.js` hoga (main chalaunga, aap dekhoge). Task file upar wali list se.

**Coming later (abhi nahi):** modules `import`/`export` (1.13) · promises/`async` (1.15) · `Map`/`Set` (1.17) · classes (1.19)

---

## ✅ Checklist (step complete hone par tick karo)
- [x] Step 1 – Object destructuring (basic, rename, default)
- [x] Step 2 – Nested destructuring + `undefined` trap
- [x] Step 3 – Array destructuring

🧾 Short summary
	                    Object { }	                                Array [ ]
Kaise nikalta hai	    naam (key) se	                            position se
Variable ka naam	    key jaisa (ya rename key: naam)	            kuch bhi
Skip	                jo key nahi chahiye, likho hi mat	        khaali comma [, second]
Missing	                undefined	                                undefined
Default	                { role = "viewer" }	                        [a, b = "edge"]
Galat cheez pe lagaya	undefined/null pe Cannot destructure...	    object pe ... is not iterable

- [x] Step 4 – Destructuring in function parameters
- [x] Step 5 – Spread `...`
- [x] Step 6 – Rest `...` + spread vs rest
- [x] Step 7 – Template literals
- [x] Step 8 – Other ES6+ tour
- [x] Revision file
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.12-destructuring-spread-rest.md`
