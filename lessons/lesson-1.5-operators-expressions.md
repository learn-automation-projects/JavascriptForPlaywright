# Lesson 1.5 – Operators & Expressions (`%`, `+=`, `&&`/`||`, `??`, `?.`, `??=`, ternary)

> Phase 1A · Completed: 2026-11-15 · Practice files: `practice/phase-01-javascript/lesson-05/` (01–09)

**Operator** = symbol jo values pe kaam kare. **Expression** = code jo ek value de (`2 + 3` → `5`).
**4 families:** Math (number deti hai) · Compare (`true`/`false`) · Safety/default (`??`, `?.`, `??=`) · Choose (ternary).

---

## 1. Arithmetic
`+` `-` `*` `/` `%` (remainder) `**` (power).
```js
5 / 2      // 2.5  (JS has no integer division; Math.floor(5 / 2) → 2)
10 % 3     // 1    (10 toffee, 3 kids → 1 left over)
8 % 2      // 0    → even number
"10" % 3   // 1    (% is math-only, like -, so "10" becomes a number)
7 % 3      // 1    → round-robin: test 7 goes to tester/browser 1
```
**Round-robin** = baari-baari baantna (0, 1, 2, 0, 1, 2…). Concept ka naam hai, tool `%` hai.

## 2. Assignment & compound assignment
`=` matlab "dabbe mein daalo", "barabar hai" nahi.
```js
let attempt = 0;
attempt += 1;   // attempt = attempt + 1
attempt++;      // +1 only. Keep it on its own line.
let count = "2";
count += 1;     // "21" ⚠️ string + → glue
const max = 3;
max += 1;       // TypeError: Assignment to constant variable.
```
`x++` vs `x += 1`: dabbe pe same effect. `x++` sirf 1 badhata hai, aur expression ke andar **purani** value deta hai (`console.log(x++)` → old value).

## 3. Comparison
`>` `<` `>=` `<=` `===` `!==` → hamesha boolean.
- `"5" !== 5` → `true` (`!==` ka sawaal: "kya ALAG hain?")
- ⚠️ **Dono side string** → dictionary order, **pehla character**: `"10" > "9"` → `false`, `"20" > "3"` → `false`
- Ek side number → dono number: `"10" > 9` → `true`
- Prices compare karne se pehle `Number()` (sort-test bug).

## 4. Logical `&&` `||` `!`
- `&&` AND (login: username **aur** password dono sahi)
- `||` OR (discount: member **ya** coupon)
- `!` NOT: **hamesha boolean**. 2 steps: falsy list mein hai? → ulta. `!""` → `true`, `!"0"` → `false`, `!"false"` → `false`. `!!x` = `Boolean(x)`.
- Comparison pehle chalta hai, `&&` baad mein: `count > 0 && count < 10`.

## 5. Short-circuit (`&&`/`||` return a value)
- `||` → pehla **truthy** do: `"" || "Guest"` → `"Guest"`
- `&&` → pehla **falsy** do, sab truthy → last: `null && "Hi"` → `null`, `"Ravi" && "Hi"` → `"Hi"`
- Jawab pehli value se mil gaya → right side **chalti hi nahi** (`false && console.log(...)` prints nothing).

## 6. Nullish coalescing `??`
`??` sirf `null` / `undefined` pe default lagata hai. `0`, `""`, `false` = asli values.
```js
0 || 2           // 2 ❌ user wanted 0 retries
0 ?? 2           // 0 ✅
false || true    // true ❌ headless forced on
false ?? true    // false ✅
config.timeout ?? 30000   // missing property → undefined → 30000
```
**Rule:** config defaults (timeout, retries, headless, count) → **`??`**. Playwright `timeout: 0` = no limit.
`a || b ?? c` → SyntaxError, brackets lagao.

## 7. Optional chaining `?.`
Building story: har floor pe pehle jhaanko. Left side `null`/`undefined` → ruk jao, `undefined` do, crash nahi.
```js
emptyResponse.user?.address?.city            // undefined
emptyResponse.user?.name ?? "Unknown"        // "Unknown" (read the whole line!)
emptyResponse.user.address                   // TypeError: Cannot read properties of undefined (reading 'address')
```
Error mein `(reading 'x')` → `x` ke **left** wali cheez `undefined` thi.

## 8. Logical assignment
`x ??= 5` (null/undefined → 5) · `x ||= 5` (falsy → 5) · `x &&= 5` (truthy → 5).
```js
let retries = 0;  retries ??= 2;   // 0
let old = 0;      old ||= 2;       // 2
const config = {};
config.timeout ??= 30000;          // works: mutation, not reassignment (1.3)
```

## 9. Ternary + precedence
`condition ? ifTrue : ifFalse` → ek value chunta hai. `const workers = isCI ? 1 : 4;` (Full if/else → 1.6.)
**Order:** `()` → `!` `**` → `*` `/` `%` → `+` `-` → `>` `<` → `===` → `&&` → `||` `??` → `? :` → `=` `??=`.
```js
"Workers: " + isCI ? 1 : 4     // 1 ⚠️ label lost ("Workers: true" is truthy)
"Workers: " + (isCI ? 1 : 4)   // "Workers: 1" ✅
```
**Doubt ho to brackets lagao.**

---

## ✅ Final Knowledge Check: Questions & Answers (3.75/5 + Bonus)

**Q1.** (a) `11 % 4` → `3` (b) `attempt` 2, `+= 3` → `5` (c) `"3" += 1` → `"31"` (string).

**Q2.** (a) `"20" > "3"` → `false` (both strings → first character `"2"` vs `"3"`). (b) `true && false` → `false`. (c) `!"false"` → `false` (`"false"` is a non-empty string → truthy → flipped). *(I answered `true` for (a) and (c): didn't notice the quotes.)*

**Q3.** `config = { retries: 0, headless: false }`: (a) `config.retries || 3` → `3` (b) `config.retries ?? 3` → `0` (c) `config.workers ?? 4` → `4`. (d) `??` is safe because `0`, `""` and `false` can be valid values, while `||` treats them as missing.

**Q4.** (a) `undefined` (b) `"Not given"` (c) `TypeError: Cannot read properties of undefined (reading 'id')`.

**Q5.** (a) `settings.timeout ??= 30000;` (b) Corrected (my answer had no variable, so the result was thrown away):
```js
const result = statusCode === 201 ? "PASS" : "FAIL";
```

**Bonus.** `"Retries: " + isCI ? 2 : 0` with `isCI = false` → `2` (`"Retries: false"` is truthy). Fix: `console.log("Retries: " + (isCI ? 2 : 0));` → `Retries: 0`.

**Habit:** quotes `" "` dikhe → ruko → "number ya text?" → string rules on.
