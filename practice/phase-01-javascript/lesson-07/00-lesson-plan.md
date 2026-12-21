# Lesson 1.7 – Lesson Plan (kya seekhenge)

> **Topic:** Loops: `for`, `for..of`, `while`, `do..while`, `for..in`, `break` / `continue`
> **Folder:** `practice/phase-01-javascript/lesson-07/` · Run: `node <file>`
> **Notes:** [lesson-1.7-loops.md](../../../lessons/lesson-1.7-loops.md) · **Score:** 4/5 + Bonus ✅

🔁 **Ek line mein poora lesson:** ek hi kaam baar-baar karna. `for` = gine hue rounds, `for..of` = conveyor belt se har item, `while` = jab tak condition sahi hai, `break` = ruk jao, `continue` = yeh wala chhodo.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | `for` loop | init / condition / update, round-by-round trace | Table rows index se padhna | `01-for-loop.js` |
| 2 | Array preview + off-by-one | Index `0` se, `.length`, `<` vs `<=` | Last row miss / extra row bug | `02-array-index.js` |
| 3 | `for..of` | Har value seedhe | Har browser / user ke liye same check | `03-for-of.js` |
| 4 | `break` vs `continue` | Loop rokna vs ek round chhodna | Disabled items skip, match milte hi ruk jao | `04-break-continue.js` |
| 5 | `while` retry | Max attempts counter + success pe `break` | Retry / polling (Playwright mein auto-wait) | `05-while-retry.js` |
| 6 | Infinite loop | Kaisa dikhta hai, `Ctrl + C` se rokna | Hang hua test | `06-infinite-loop.js` |
| 7 | `while` + `continue` trap | Counter update se pehle `continue` = infinite loop | Retry loop bug | `07-continue-trap.js` |
| 8 | `do..while` | Kam se kam 1 baar chalta hai | Pehle try, phir check | `08-do-while.js` |
| 9 | `for..in` | Object ki **keys** (array pe nahi) | Config keys padhna | `09-for-in.js` |
| 10 | Loop + `if` | Loop ke andar filter / count | Passed / failed count | `10-loop-if.js` |
| – | Knowledge check | 5 sawaal + bonus | – | `11-knowledgeCheck.js` |

**Coming later:** functions (1.8) · array methods `map` / `filter` (1.10)

---

## ✅ Checklist
- [x] Step 1 – `for` loop
- [x] Step 2 – Array preview + off-by-one
- [x] Step 3 – `for..of`
- [x] Step 4 – `break` vs `continue`
- [x] Step 5 – `while` retry
- [x] Step 6 – Infinite loop + `Ctrl + C`
- [x] Step 7 – `continue` trap
- [x] Step 8 – `do..while`
- [x] Step 9 – `for..in`
- [x] Step 10 – Loop + `if`
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.7-loops.md`
