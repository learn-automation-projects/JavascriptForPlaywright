# Lesson 1.3 – Lesson Plan (kya seekhenge)

> **Topic:** Variables: `var`, `let`, `const`
> **Folder:** `practice/phase-01-javascript/lesson-03/` · Run: `node <file>`
> **Notes:** [lesson-1.3-var-let-const.md](../../../lessons/lesson-1.3-var-let-const.md) · **Score:** 4.75/5 + Bonus ✅

📦 **Ek line mein poora lesson:** variable ek **dabba** hai jispe label laga hai. `const` = dabba **seal** (naya dabba nahi rakh sakte, par andar ka saamaan badal sakta hai), `let` = dabba badal sakte ho, `var` = purana dabba jo hamesha leak karta hai.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | `const` vs `let` | Default `const`, reassign karna ho tab `let`; `TypeError: Assignment to constant variable` | `const page`, `const user = {...}` | `01-const-vs-let.js` |
| 2 | Reassignment vs mutation | `const` object/array ke andar badal sakte ho, naya value assign nahi | Test data object update karna | `02-reassign-vs-mutate.js` |
| 3 | Scope: block vs function | `let`/`const` `{ }` ke andar band, `var` bahar leak | `test` ke andar variables | `03-scope.js` |
| 4 | Hoisting aur TDZ | `var` → `undefined`, `let`/`const` → `ReferenceError` (TDZ) | Variable declare karne se pehle use karna = bug | `04-hoisting-tdz.js` |
| 5 | Redeclare + `const` bina value | `SyntaxError` (file chalti hi nahi) | Copy-paste se duplicate variable | `05-redeclare.js` |
| 6 | 3 error types | `SyntaxError` vs `ReferenceError` vs `TypeError`: pehla shabd padho | Failed test ka error type pehchaanna | `06-two-errors.js` |
| – | Knowledge check | 5 sawaal + bonus | – | (chat mein) |

**Coming later:** data types (1.4) · scope + closures detail (1.9)

---

## ✅ Checklist
- [x] Step 1 – `const` vs `let`
- [x] Step 2 – Reassignment vs mutation
- [x] Step 3 – Block vs function scope
- [x] Step 4 – Hoisting + TDZ
- [x] Step 5 – Redeclare + `const` bina value
- [x] Step 6 – 3 error types
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.3-var-let-const.md`
