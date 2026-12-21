# Lesson 1.4 – Data Types, `typeof`, Conversion & Coercion, `==` vs `===`

> Phase 1A · Completed: 2026-11-15 · Practice files: `practice/phase-01-javascript/lesson-04/` (01–08)

---

## 1. Data types + `typeof`
Excel analogy: cell mein `5` likha ho, lekin format **Text** ho to math nahi hota. Screen pe same, andar alag.

| Type | Example | Automation |
|---|---|---|
| `string` | `"Laptop"`, `"5"` | Page text, URL. **`textContent()` hamesha string deta hai** |
| `number` | `5`, `499.99`, `NaN` | Count, price, timeout |
| `boolean` | `true` / `false` | `isVisible`, `inStock` |
| `undefined` | `let x;` | Missing property: `testUser.phone` |
| `null` | `null` | `getAttribute("href")` jab attribute nahi hai |
| `object` | `{ }`, `[ ]` | Test data, API JSON, `allTextContents()` list |

`typeof` jawab **string mein, small letters mein** deta hai: `typeof x === "object"` (not `"Object"`).
Node colours: **number/boolean = orange**, **string = white**.

## 2. `null` vs `undefined`
Jira "Assignee" field: **`undefined`** = kisi ne field chhua hi nahi (JS deta hai). **`null`** = jaan-boojh ke "Unassigned" (programmer/library deta hai).
Missing property → `undefined`, **error nahi**. Crash agli line pe: `phone.length` → `TypeError: Cannot read properties of undefined`.

## 3. 3 famous `typeof` traps
```js
typeof null   // "object"  (1995 bug, never fixed)
typeof NaN    // "number"  (thermometer showing "ERR": number slot, failed reading)
typeof []     // "object"  → use Array.isArray(x) for lists
```

## 4. Explicit conversion (aap khud badlo)
```js
Number("3")          // 3
String(5000)         // "5000"
Number("₹1,299")     // NaN  (strict: one extra char → NaN, no crash!)
Number("")           // 0    (surprise)
parseInt("5 items")  // 5    (clerk reads from left, stops at first non-digit)
parseInt("499.99")   // 499  (parseFloat → 499.99)
parseInt("₹1,299")   // NaN  (first char not a digit)
parseInt("1,299")    // 1  ⚠️ silent wrong number, worse than NaN
```
**Pehle clean, phir convert:**
```js
const price = Number(priceText.replaceAll("₹", "").replaceAll(",", ""));   // 1299
```
`NaN` chup-chaap aage badhta hai (`NaN * 2` = `NaN`). Report mein `NaN` = kahin text ko number banaya jo pure digits nahi tha.
Sirf text check karna ho to convert mat karo. Convert tab, jab **math** karna ho.

## 5. Implicit coercion (JS khud badle)
`+` ke 2 kaam (jodna + chipkaana). **Ek bhi side string → chipkaata hai.** `-` `*` `/` sirf math → string ko number bana dete hain.
```js
"3" + 1              // "31"
"3" - 1              // 2
"Total: " + 5 + 5    // "Total: 55"  (left to right)
"Total: " + (5 + 5)  // "Total: 10"
process.env.RETRIES + 1          // "21" ⚠️ env vars are always strings
Number(process.env.RETRIES) + 1  // 3 ✅
```

## 6. `==` vs `===`
- **`===` strict reviewer:** value + type dono same. No conversion.
- **`==` loose reviewer:** pehle type badalta hai, phir compare. **Bugs pass kar deta hai.**
```js
"3" == 3            // true      "3" === 3            // false
0 == ""             // true (Number("") is 0)    0 === ""   // false
null == undefined   // true      null === undefined   // false
```
Bug example: badge **khaali** (`""`), `badgeText == 0` → `true` → test pass, bug hidden 😱.
**Rule: hamesha `===` / `!==`.** Playwright `toBe()` bhi strict hai: `Expected: 3 / Received: "3"` → quotes = string aayi.

## 7. Truthy / Falsy
Gate guard sirf dekhta hai "haath khaali hai ya nahi". **6 falsy:** `false`, `0`, `""`, `null`, `undefined`, `NaN`. Baaki sab truthy.
```js
Boolean("0")      // true
Boolean("false")  // true
Boolean([])       // true ⚠️ empty list is still truthy
names.length === 0   // ✅ correct "is list empty?" check
```

---

## ✅ Final Knowledge Check: Questions & Answers (4.5/5 + Bonus)

**Q1. `typeof`:** (a) `"42"` → `string` (b) `null` → `object` (c) `NaN` → `number` (d) `[...]` → `object`.

**Q2.** (a) `Number("₹2,499")` → `NaN`. (b) `parseInt("2,499")` → `2` (stops at comma). (c) Corrected:
```js
const priceText = "₹2,499";
const price = Number(priceText.replaceAll("₹", "").replaceAll(",", ""));   // 2499
```
(My answer missed `Number()` so the result stayed the string `"2499"`, didn't declare `newtext`, and used `let` where `const` fits.)

**Q3.** `const count = "4"`: (a) `count + 1` → `"41"` (b) `count - 1` → `3` (c) `process.env.TIMEOUT + 1000` → `"50001000"`.

**Q4.** (a) `"5" == 5` → `true` (b) `"5" === 5` → `false` (c) `"" == 0` → `true` (missed in my answer). (d) `===` checks value and type with no conversion. `==` silently converts types, so a wrong value can pass the test and hide a real bug.

**Q5.** (a) `false`, `0`, `""`, `null`, `undefined`, `NaN`. (b) `Boolean("0")` → `true` (c) `Boolean([])` → `true`.

**Bonus.** `Expected: 3 / Received: "3"`: (a) `textContent()` returned a string, the test expected a number. (b) `expect(Number(badgeText)).toBe(3);`
