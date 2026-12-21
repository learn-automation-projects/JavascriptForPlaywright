# Lesson 1.11 – Lesson Plan (kya seekhenge)

> **Topic:** Objects & object methods, reference vs value, shallow vs deep copy
> **Folder:** `practice/phase-01-javascript/lesson-11/` · Run: `node <file>`
> **Notes:** [lesson-1.11-objects.md](../../../lessons/lesson-1.11-objects.md) · **Score:** 4/5 + Bonus ✅
> Demo files: `NN-demo-*.js` · Purani overview file: `00-overview.md`

🗂️ **Ek line mein poora lesson:** object = **test-user ka profile card** jisme labelled fields hain. Do variables ek hi object pe = do log, **ek hi ghar ka address** 🏠 (do ghar nahi). Shallow copy = pehle page ki photocopy, andar ka folder abhi bhi shared.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | Basics + missing key | Key-value, missing → `undefined`, `?.` / `??` | Test user object | `01-object-basics.js` |
| 2 | Dot vs bracket | `config[env]`, `"Content-Type"` jaise keys | Env config, headers | `02-bracket-notation.js` |
| 3 | Add / update / delete + key check | `in` vs `Object.hasOwn` | Payload banana | `03-add-update-delete.js` |
| 4 | Nested + array of objects | `find` / `filter` on users | Users by role | `04-nested-array-of-objects.js` |
| 5 | Shorthand | Property, method, computed key | `{ email, password }` payload | `05-shorthand.js` |
| 6 | `keys` / `values` / `entries` | `for..of [k, v]` vs `for..in`, `fromEntries` | `response.headers()` padhna | `06-keys-values-entries.js` |
| 7 | Reference vs value | `[1] === [1]` → `false` | `toBe` vs `toEqual` | `07-reference-vs-value.js` |
| 8 | Function mutation trap | Parameter se original badal gaya | Shared test data = flaky | `08-function-mutation.js` |
| 9 | Content compare | `join`, `JSON.stringify` (order caveat) | Deep equal assertions | `09-compare-content.js` |
| 10 | Shallow copy | Spread / `Object.assign`, override order, nested shared | Data factory `{ ...default, ...overrides }` | `10-shallow-copy.js` |
| 11 | Deep copy + freeze | `structuredClone` (functions nahi), `Object.freeze` (shallow) | Fixture data safe copy | `11-deep-copy-freeze.js` |
| – | Revision (Playwright examples) | Har concept framework scenario mein | Poora framework feel | `12-revision-playwright.js` |
| – | Knowledge check | 5 sawaal + bonus | – | `13-knowledgeCheck.js` |

**Coming later:** destructuring, spread, rest (1.12) · modules (1.13)

---

## ✅ Checklist
- [x] Step 1 – Basics + missing key
- [x] Step 2 – Dot vs bracket
- [x] Step 3 – Add / update / delete + key check
- [x] Step 4 – Nested + array of objects
- [x] Step 5 – Shorthand
- [x] Step 6 – `keys` / `values` / `entries`
- [x] Step 7 – Reference vs value
- [x] Step 8 – Function mutation trap
- [x] Step 9 – Content compare
- [x] Step 10 – Shallow copy
- [x] Step 11 – Deep copy + freeze
- [x] Revision file
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.11-objects.md`
