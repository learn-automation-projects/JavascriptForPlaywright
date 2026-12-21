# Lesson 1.10 – Lesson Plan (kya seekhenge)

> **Topic:** Arrays & array methods (`map`, `filter`, `reduce`, `find`, `some`, `every`, `sort`)
> **Folder:** `practice/phase-01-javascript/lesson-10/` · Run: `node <file>`
> **Notes:** [lesson-1.10-arrays.md](../../../lessons/lesson-1.10-arrays.md) · **Score:** 4/5 + Bonus 2/3 ✅
> Demo files: `NN-demo-*.js` · Purani overview file: `00-array.md`

🚂 **Ek line mein poora lesson:** array = **numbered train ke dibbe** (index `0` se). `map` = har dibbe ka saamaan badlo, `filter` = sirf kuch dibbe rakho, `find` = pehla matching dibba, `reduce` = calculator pe running total 🧮.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | Basics | Index, `length`, `at(-1)`, out-of-range → `undefined` | Rows / browsers ki list | `01-array-basics.js` |
| 2 | Update + `const` + `isArray` | `const` array badal sakta hai, `Array.isArray` | `typeof []` trap fix | `02-update-const-isarray.js` |
| 3 | `push` / `pop` / `shift` / `unshift` | Add/remove + **kya return karte hain** | Queue of test users | `03-push-pop-shift.js` |
| 4 | `includes` / `indexOf` / `join` | Search (`-1`, index-0 trap), text banana | "Error message list mein hai?" | `04-includes-indexof-join.js` |
| 5 | `slice` vs `splice` | Copy vs cut ✂️, spread, same-reference trap | Original data safe rakhna | `05-slice-splice.js` |
| 6 | `forEach` | Har item pe kaam, return nahi | Har row log karna | `06-forEach.js` |
| 7 | `map` | Same length, transformed | `allTextContents()` → `trim` → `Number` | `07-map.js` |
| 8 | `filter` | Matching items rakho | Failed results nikaalna | `08-filter.js` |
| 9 | `find` / `findIndex` | Pehla match ya `undefined` / `-1` | User by role | `09-find.js` |
| 10 | `some` / `every` | Boolean; empty array trap | "Saare prices > 0?" | `10-some-every.js` |
| 11 | `reduce` | Accumulator trace, initial value | Cart total vs displayed total | `11-reduce.js` |
| 12 | Chaining | `filter(...).map(...)` | Clean + filter + compare | `12-chaining.js` |
| 13 | `sort` | Default text sort trap, `(a, b) => a - b` | Column sorted check | `13-sort.js` |
| 14 | `sort` mutates | `toSorted`, mutating vs non-mutating | Sorted-test false positive | `14-sort-mutates.js` |
| – | Knowledge check | 5 sawaal + bonus | – | `15-knowledgeCheck.js` |

**Coming later:** objects + reference vs value (1.11) · spread / destructuring detail (1.12)

---

## ✅ Checklist
- [x] Step 1 – Basics
- [x] Step 2 – Update + `const` + `isArray`
- [x] Step 3 – `push` / `pop` / `shift` / `unshift`
- [x] Step 4 – `includes` / `indexOf` / `join`
- [x] Step 5 – `slice` vs `splice`
- [x] Step 6 – `forEach`
- [x] Step 7 – `map`
- [x] Step 8 – `filter`
- [x] Step 9 – `find` / `findIndex`
- [x] Step 10 – `some` / `every`
- [x] Step 11 – `reduce`
- [x] Step 12 – Chaining
- [x] Step 13 – `sort`
- [x] Step 14 – `sort` mutates / `toSorted`
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.10-arrays.md`
