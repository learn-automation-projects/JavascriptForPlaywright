# Lesson 1.4 – Lesson Plan (kya seekhenge)

> **Topic:** Data types, `typeof`, `null` vs `undefined`, conversion, coercion, `==` vs `===`, truthy/falsy
> **Folder:** `practice/phase-01-javascript/lesson-04/` · Run: `node <file>`
> **Notes:** [lesson-1.4-data-types-coercion.md](../../../lessons/lesson-1.4-data-types-coercion.md) · **Score:** 4.5/5 + Bonus ✅

🏷️ **Ek line mein poora lesson:** har dabbe ke andar ek **type** ka saamaan hai (text, number, true/false...). `typeof` label padhta hai, `Number()` / `String()` saamaan badalta hai, aur JS kabhi-kabhi **khud chupke se** badal deta hai (coercion).

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | Data types + `typeof` | `string`, `number`, `boolean`, `undefined`, `object`... | UI text hamesha **string** aata hai | `01-typeof.js` |
| 2 | `null` vs `undefined` | "Khaali rakha" vs "kabhi diya hi nahi" | Missing API field → `undefined` | `02-null-undefined.js` |
| 3 | `typeof` traps | `typeof null` → `"object"`, `typeof NaN` → `"number"`, `typeof []` → `"object"` | Data check karte waqt galat type | `03-typeof-objects.js` |
| 4 | Explicit conversion | `Number()`, `String()`, `Boolean()` | `"₹1,299"` → `1299` compare karna | `04-number-string.js` |
| 5 | `parseInt` / `parseFloat` + `NaN` | Text ke shuru se number nikaalna, `NaN` kab aata hai | Price / count text parse karna | `05-parse.js` |
| 6 | Implicit coercion | `"5" + 1` → `"51"`, `"5" - 1` → `4` | String + number bugs | `06-coercion.js` |
| 7 | `==` vs `===` | Hamesha `===` (type bhi check) | Assertions mein strict compare | `07-equality.js` |
| 8 | Truthy / falsy | 6 falsy values: `false`, `0`, `""`, `null`, `undefined`, `NaN` | `if (count)` jab `0` bhi valid ho | `08-truthy-falsy.js` |
| – | Knowledge check | 5 sawaal + bonus | – | (chat mein) |

**Coming later:** operators, `??`, `?.` (1.5) · conditionals (1.6)

---

## ✅ Checklist
- [x] Step 1 – Data types + `typeof`
- [x] Step 2 – `null` vs `undefined`
- [x] Step 3 – `typeof` traps
- [x] Step 4 – Explicit conversion
- [x] Step 5 – `parseInt` / `parseFloat` + `NaN`
- [x] Step 6 – Implicit coercion
- [x] Step 7 – `==` vs `===`
- [x] Step 8 – Truthy / falsy
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.4-data-types-coercion.md`
