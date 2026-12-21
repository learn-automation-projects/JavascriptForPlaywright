# Lesson 1.9 – Lesson Plan (kya seekhenge)

> **Topic:** Scope (global / function / block), closures, `this` basics
> **Folder:** `practice/phase-01-javascript/lesson-09/` · Run: `node <file>`
> **Notes:** [lesson-1.9-scope-closures-this.md](../../../lessons/lesson-1.9-scope-closures-this.md) · **Score:** 4.75/5 + Bonus ½ ✅

🏠 **Ek line mein poora lesson:** **scope** = ghar ke kamre (andar se bahar khidki se dikhta hai, bahar se andar nahi). **Closure** = function ke saath ek **backpack** 🎒 jisme uske janam ki jagah ke variables hain. **`this`** = jis object pe dot laga, "main" wahi hai.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | Teen scopes | Global, function, block | Variables `test` ke andar rakhna | `01-three-scopes.js` |
| 2 | Scope chain | Andar nahi mila → bahar dhoondho | Helper outer config padhta hai | `02-scope-chain.js` |
| 3 | Shadowing + `let` bhoolna | Same naam andar/bahar; `let` bhoola = bahar wala overwrite | Accidental global bug | `03-shadowing.js` |
| 4 | `var` inside function | Function scope, block se leak | Purana code padhna | `04-var-in-function.js` |
| 5 | Global = shared fridge | Shared state → flaky parallel tests | Module-level `let` avoid karo | `05-global-risk.js` |
| 6 | Closure intro | Function + backpack | Configured helpers | `06-closure-intro.js` |
| 7 | Counter factory | Har outer call = naya backpack (private state) | Unique IDs | `07-counter-factory.js` |
| 8 | Email generator | `createEmailGenerator("admin")` → `admin_1@...` | Unique test data | `08-email-generator.js` |
| 9 | `setTimeout` + `var` vs `let` loop | "Baad mein chalo" + loop trap | Async callbacks (preview) | `09a-run-later.js`, `09b-var-loop.js`, `09c-let-loop.js` |
| 10 | `this` in method | Dot ke left wala object | Page object `this.page` (preview) | `10-this-method.js` |
| 11 | Lost `this` | Method ko callback banaya → `this` kho gaya, arrow wrapper fix | Callbacks mein methods pass karna | `11-lost-this.js` |
| 12 | Arrow ka `this` nahi | Arrow bahar se `this` leta hai | Object method arrow mat banao | `12-arrow-this.js` |
| – | Knowledge check | 5 sawaal + bonus | – | `13-knowledgeCheck.js` |

**Coming later:** arrays + methods (1.10) · classes + `this` detail (1.19)

---

## ✅ Checklist
- [x] Step 1 – Teen scopes
- [x] Step 2 – Scope chain
- [x] Step 3 – Shadowing + `let` bhoolna
- [x] Step 4 – `var` inside function
- [x] Step 5 – Global risk
- [x] Step 6 – Closure intro
- [x] Step 7 – Counter factory
- [x] Step 8 – Email generator
- [x] Step 9 – `setTimeout` + `var` vs `let` loop
- [x] Step 10 – `this` in method
- [x] Step 11 – Lost `this`
- [x] Step 12 – Arrow `this`
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.9-scope-closures-this.md`
