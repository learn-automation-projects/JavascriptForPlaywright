# Lesson 1.5 – Lesson Plan (kya seekhenge)

> **Topic:** Operators & expressions (arithmetic, comparison, logical, `??`, `?.`, logical assignment, ternary)
> **Folder:** `practice/phase-01-javascript/lesson-05/` · Run: `node <file>`
> **Notes:** [lesson-1.5-operators-expressions.md](../../../lessons/lesson-1.5-operators-expressions.md) · **Score:** 3.75/5 + Bonus ✅

🧰 **Ek line mein poora lesson:** operators ke **4 parivaar**: **Math** (`+ - * / %`), **Compare** (`=== > <`), **Safety-default** (`&& || ?? ?.`), **Choose** (`? :`).

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | Arithmetic | `+ - * / % **`, `%` = remainder | Retry count, even/odd rows | `01-arithmetic.js` |
| 2 | Assignment | `+=`, `-=`, `++`, `--` | Counters (passed / failed) | `02-assignment.js` |
| 3 | Comparison | `> < >= <=`, **string vs string** (`"20" > "3"` → `false`) | Price/count compare se pehle `Number()` | `03-comparison.js` |
| 4 | Logical `&&` `||` `!` | AND / OR / NOT | "logged in **aur** admin" conditions | `04-logical.js` |
| 5 | Short-circuit | `&&` / `||` value return karte hain | Default values, safe calls | `05-short-circuit.js` |
| 6 | `??` vs `||` | `??` sirf `null`/`undefined` pe; `0` / `""` valid rehte hain | `timeout ?? 30000` config defaults | `06-nullish.js` |
| 7 | Optional chaining `?.` | Missing object pe crash nahi, `undefined` milta hai | `response?.data?.user?.email` | `07-optional-chaining.js` |
| 8 | Logical assignment | `??=`, `||=`, `&&=` | Missing config fill karna | `08-logical-assignment.js` |
| 9 | Ternary + precedence | `cond ? a : b`, brackets se order clear | `isCI ? 2 : 0` retries | `09-ternary.js` |
| – | Knowledge check | 5 sawaal + bonus | – | (chat mein) |

**Coming later:** `if/else`, `switch` (1.6) · loops (1.7)

---

## ✅ Checklist
- [x] Step 1 – Arithmetic + `%`
- [x] Step 2 – Assignment / `++`
- [x] Step 3 – Comparison (string vs string trap)
- [x] Step 4 – Logical `&&` `||` `!`
- [x] Step 5 – Short-circuit
- [x] Step 6 – `??` vs `||`
- [x] Step 7 – Optional chaining `?.`
- [x] Step 8 – Logical assignment
- [x] Step 9 – Ternary + precedence
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.5-operators-expressions.md`
