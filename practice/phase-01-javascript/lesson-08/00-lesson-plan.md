# Lesson 1.8 – Lesson Plan (kya seekhenge)

> **Topic:** Functions, parameters, `return`, arrow functions, callbacks
> **Folder:** `practice/phase-01-javascript/lesson-08/` · Run: `node <file>`
> **Notes:** [lesson-1.8-functions.md](../../../lessons/lesson-1.8-functions.md) · **Score:** 4.75/5 + Bonus ✅

🧩 **Ek line mein poora lesson:** function = **reusable test step** (jaise "login karo"). Ek baar likho, baar-baar call karo. Parameters = template ke blanks, arguments = bhari hui values, `return` = wapas aane wala result 🎁.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | Declaration vs call | Function banana vs chalana | `login()` helper | `01-first-function.js` |
| 2 | Parameters vs arguments | Blanks vs values | `login(username, password)` | `02-parameters.js` |
| 3 | `return` vs `console.log` | Value wapas aana vs sirf print; bina `return` → `undefined` | Helper result use karna | `03-return-vs-log.js` |
| 4 | Return value store karo | `const result = fn()` (last step!) | `const url = getBaseUrl(env)` | `04-store-return.js` |
| 5 | Default params + missing args | Default sirf `undefined` pe | `buildEmail(prefix = "user")` | `05-default-params.js` |
| 6 | Guard clauses + early `return` | Galat input pe pehle hi bahar | Input validation | `06-guard-return.js` |
| 7 | Declaration vs expression | Hoisting fark, TDZ | Helper files ka order | `07-expression-vs-declaration.js` |
| 8 | Arrow functions | Full form → short form (implicit return) | `async ({ page }) => {}` | `08-arrow.js` |
| 9 | Object return trap | `() => ({ ... })` brackets zaroori | Test data builders | `09-arrow-object.js` |
| 10 | Functions calling functions + callbacks | `fn` vs `fn()`, function ko pass karna | `test("name", callback)` | `10-functions-calling-functions.js` |
| 11 | Pure vs side effects | Same input → same output vs bahar badlav | Predictable helpers | `11-pure-vs-side-effects.js` |
| – | Knowledge check | 5 sawaal + bonus | – | `12-knowledgeCheck.js` |

**Coming later:** scope, closures, `this` (1.9) · `async` / `await` (1.15)

---

## ✅ Checklist
- [x] Step 1 – Declaration vs call
- [x] Step 2 – Parameters vs arguments
- [x] Step 3 – `return` vs `console.log`
- [x] Step 4 – Return value store karo
- [x] Step 5 – Default params + missing args
- [x] Step 6 – Guard clauses + early `return`
- [x] Step 7 – Declaration vs expression
- [x] Step 8 – Arrow functions
- [x] Step 9 – Object return trap
- [x] Step 10 – Functions calling functions + callbacks
- [x] Step 11 – Pure vs side effects
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.8-functions.md`
