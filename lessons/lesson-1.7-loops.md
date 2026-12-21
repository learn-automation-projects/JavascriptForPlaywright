# Lesson 1.7 – Loops (`for`, `while`, `do..while`, `for..of`, `for..in`, `break/continue`)

> Phase 1A · Completed: 2026-11-16 · Practice files: `practice/phase-01-javascript/lesson-07/` (01–11)

**Loop** = same kaam baar baar: "jab tak condition true hai, repeat karo." Copy-paste ki jagah loop.

---

## 1. `for` loop: init / condition / update
```js
for (let i = 1; i <= 3; i++) {   // let: i changes every round
  console.log("Round " + i);
}
```
Order: **init (1 baar) → check → body → update → check → … → check false → bahar**.
Loop ruka tab `i = 4` (ek **extra `++`** ke baad hi condition false hoti hai).
**Round** = jitni baar body chali = jitni lines print hui (last check round nahi hai).
**Trace habit:** sirf **code** dekh ke, asli names ke saath: `Round 1: user = 1 → 1 <= 4 true → prints "…" → user = 2`.

## 2. Array preview (full → 1.10) + off-by-one 🐛
```js
const rows = ["Ravi", "Asha", "John"];   // index 0, 1, 2 (🏢 Ground floor = 0)
rows.length                             // 3 → last index = length - 1
rows[3]                                 // undefined (no crash… until rows[3].toUpperCase() → TypeError)
for (let i = 0; i < rows.length; i++) { console.log(`Row ${i}: ${rows[i]}`); }
```
❌ `i <= rows.length` → 1 round zyada → `Row 3: undefined`. ❌ `i = 1` se shuru → pehla item skip.
Fix = **condition / start value** badlo, data nahi.

## 3. `for..of`: values seedhe (🏭 conveyor belt)
```js
for (const browser of browsers) { console.log(`Running login test on ${browser}`); }
```
Index/`.length` nahi → off-by-one risk zero. `const` OK (har round naya box).
**Counter pattern:** `let failed = 0;` loop ke **bahar** (andar rakha to har round `0`).

## 4. `continue` ⏭️ vs `break` 🛑
- `continue` = **is round** ka baaki kaam skip, agla round (disabled item skip).
- `break` = **poora loop** turant band; loop ke neeche ka code **chalta hai** (program nahi rukta).
- Skip check **sabse pehle** rakho (guard style), warna print/kaam pehle ho jaayega.
Playwright: `maxFailures` = "N fail → run roko" (break idea).

## 5. `while`: rounds pata nahi (retry / polling) 🛗
```js
let attempt = 1; let isReady = false;
while (attempt <= maxAttempts) {        // max attempts = safety
  if (attempt === readyAtAttempt) { isReady = true; break; }   // success → break
  attempt++;                             // update INSIDE body
}
if (!isReady) { console.log("Server never came up ❌"); }      // decide by flag, not attempt
```
Ready at 3 → `attempt = 3` (`break` before `++`). Never ready (max 5) → `attempt = 6`.
Real use: CI app start, OTP email, report job, payment status. **Preview:** real code mein `await` lagega; page/element ke liye Playwright **auto-waiting** + `expect` retry khud karte hain → hand-written loop sirf API/email/DB/jobs ke liye.

## 6. Infinite loop ♾️ + `Ctrl + C`
Reasons: update bhool gaye · ulti direction (`i--` with `i < 3`) · `while (true)` bina `break`.
⚠️ `while` + `continue` **before** `i++` → chup-chaap atak jaata hai (koi output nahi). `for` mein `continue` ke baad bhi `i++` chalta hai → safe.
`Ctrl + C` = **poora program** kill (`Done` print nahi hota) ≠ `break`. CI mein timeout bachata hai; Playwright test timeout default 30s.

## 7. `do..while`: kam se kam 1 baar (🏧 ATM)
```js
do { console.log("Reading page " + page); page++; } while (page <= totalPages);  // ; needed
```
`totalPages = 0` → phir bhi `Reading page 1` = bug. 0 rounds valid ho → `while`. `do..while` rare.

## 8. `for..in`: object ki **keys** 🗝️
```js
for (const key in config) { console.log(key + " = " + config[key]); }  // config[key] ✅, config.key ❌ undefined
```
❌ Array pe `for..in` → index milta hai, wo bhi **string** (`"0" + 1` = `"01"`).
❌ Object pe `for..of` → `TypeError: config is not iterable`.
Yaad: **of** = values of a list (arrays) · **in** = keys in an object.

## 🧭 Kaunsa loop kab?
Har value → `for..of` · index / row number → `for` · retry/polling → `while` + max + `break` · pehla run pakka → `do..while` · object keys → `for..in`.

---

## ✅ Final Knowledge Check: Questions & Answers (4/5 + Bonus)

**Q1.** `for (let i = 1; i < users.length; i++)` on 4 users → (a) `1: asha`, `2: john`, `3: meera` (b) 3 rounds (c) Fix: `let i = 0` (loop only, array untouched).

**Q2.** (a) `Step: open`, `Step: login`, `Run ended` (b) `break` → `continue`: `Step: open`, `Step: login`, `Step: logout`, `Run ended`.

**Q3.** (a) `true 2` (b) `okAt = 9` → `false 5` (c) No `attempt++` → infinite loop, stop with **`Ctrl + C`** *(I missed the "how to stop" half)*.

**Q4.** (a) `width: 1280`, `height: 720` (b) `viewport.key` → `width: undefined`, `height: undefined` (c) `for..in` on array → `0`, `1` *(I wrote `"0"` `"1"`: `console.log` never prints quotes)*.

**Q5.** (a) `Ran with n = 5` (runs once even though `5 < 3` is false).
(b) *(My version printed `Item 1: 0` and `Item 3: 0` because my `if` guarded only the total. Compare actual vs given expected!)*
```js
const prices = [499, 0, 1299, 0, 250];
let total = 0;
for (let i = 0; i < prices.length; i++) {
  if (prices[i] === 0) {
    continue;                       // guard first
  }
  console.log(`Item ${i}: ${prices[i]}`);
  total += prices[i];
}
console.log(`Total: ${total}`);     // Total: 2048
```

**Bonus.** `i++` before `continue` → `1`, `3`, `4`; not infinite, because the update runs before `continue` skips the rest.

**Habit:** run karo → **actual vs expected** line by line → comma, space, capital, quotes sab milao. Har sub-part ☑️ tick karo.
