# Lesson 1.10 – Arrays & array methods

> Phase 1A · Completed: 2026-11-19 · Practice files: `practice/phase-01-javascript/lesson-10/` (01–15)

**Array** = ek list, jisme items line mein rakhe hain. Index **0** se shuru hota hai.
🧺 Callback methods ek **nayi tokri** banate hain. Original array nahi badalta (sirf `sort`/`splice`/`push`... badalte hain).

---

## 1. Basics
```js
const browsers = ["chromium", "firefox", "webkit"];
browsers[0];                    // "chromium"
browsers.length;                // 3
browsers[browsers.length - 1];  // "webkit"  (= browsers.at(-1))
browsers[10];                   // undefined (error NAHI, Java jaisa nahi)
typeof browsers;                // "object"  ❌ array check ke liye kaam ka nahi
Array.isArray(browsers);        // true ✅
```
`const` array: items badal sakte ho (`browsers[0] = "edge"`, `push`). Poora naya array assign nahi kar sakte → `TypeError: Assignment to constant variable.`

## 2. Add / remove
| Method | Kahan | Return | Khaali array pe |
|---|---|---|---|
| `push` | peeche jodo | **nayi length** | – |
| `pop` | peeche se hatao | **hataya item** | `undefined` |
| `unshift` | aage jodo | **nayi length** | – |
| `shift` | aage se hatao | **hataya item** | `undefined` |

⚠️ `const first = queue.shift()` → `first` mein **item** hai (`"login"`), array nahi.

## 3. Search + join
- `includes(x)` → true/false, **strict** (`"200"` ≠ `200`, case-sensitive).
- `indexOf(x)` → index, ya `-1`. ⚠️ `if (arr.indexOf(x))` index **0** pe fail → `>= 0` / `!== -1` / `includes` use karo.
- `join()` → text, default separator **comma, bina space** (`"a,b,c"`). `join(" | ")` apna separator.

## 4. Copy vs cut ✂️
```js
tests.slice(1, 3);     // COPY: index 1 se 3 se pehle tak. Original same.
tests.splice(1, 2);    // CUT: original se 2 items hatata hai, hataye items return karta hai
[...a, ...b];          // naya array (concat jaisa)
const same = tests;    // ⚠️ copy NAHI, same array (dono naam ek hi array ke)
```

## 5. Callback methods 🧺
| Method | Callback kya bolta hai | Tokri mein kya | Return |
|---|---|---|---|
| `forEach` | kaam karo | kuch nahi | **`undefined`** (chain nahi hota) |
| `map` | naya value return karo | **callback ka return** | same length array |
| `filter` | true/false | true wale **original items** | array (no match → `[]`) |
| `find` | true/false | – | **pehla** match ya `undefined` |
| `findIndex` | true/false | – | index ya `-1` |
| `some` | true/false | – | **koi bhi** true? (pehle true pe rukta) |
| `every` | true/false | – | **saare** true? (pehle false pe rukta) |
| `reduce` | `acc` + item → naya `acc` | – | ek final value |

```js
results.map((r) => r.status === "failed");                       // [false, true, true]
results.filter((r) => r.status === "failed").map((r) => r.name); // ['search', 'cart']
```
⚠️ Traps:
- `forEach(fn())` → `fn` turant chala, `undefined` pass hua → `TypeError: undefined is not a function`.
- `map` + `{ }` bina `return` → `[undefined, undefined, ...]`.
- `find(...).name` jab match nahi → `TypeError: Cannot read properties of undefined (reading 'name')` → `find(...)?.name`.

## 6. `some` vs `every`: requirement ke shabd padho
| Requirement | Method |
|---|---|
| "**saare** / **har** ek" | `every` |
| "**koi bhi** ek" | `some` |
| "**koi bhi nahi**" | `!some(...)` (ya `every` ulti condition) |

⚠️ **Khaali array:** `[].every(...)` → `true`, `[].some(...)` → `false`. Test bina data ke pass ho jayega (false positive) → `arr.length > 0 && arr.every(...)`.
⚠️ True/false chahiye toh `some`/`every`. `filter` **array** deta hai, aur array hamesha truthy → `if` galat pass.

## 7. `reduce` 🧮
```js
const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
//  round 0: acc 0   + 200*2 = 400
//  round 1: acc 400 + 50*4  = 600
//  round 2: acc 600 + 300*1 = 900
```
Callback ka **return** = agle round ka `acc`. Initial value (`0`) hamesha do. Khaali array + no initial → `TypeError: Reduce of empty array with no initial value`.
Loop se bhi ho sakta hai; `reduce` = ek line, `const` mein result, chain mein lag jaata hai.

## 8. Chaining 🔗
```js
const pagePriceNums = priceTexts
  .map((t) => t.trim())
  .filter((t) => t !== "")
  .map((t) => Number(t.replaceAll("₹", "").replaceAll(",", "")));
```
Chain tab tak chalti hai jab tak har method **array** return kare. Beech mein `forEach` → `undefined` → `TypeError: Cannot read properties of undefined (reading 'filter')`.

## 9. `sort` ⚠️
```js
[10, 9, 1, 2, 20].sort();          // [1, 10, 2, 20, 9]  default = TEXT compare (pehla character)
[10, 9, 1, 2, 20].sort((a, b) => a - b);   // ascending  [1, 2, 9, 10, 20]
[10, 9, 1, 2, 20].sort((a, b) => b - a);   // descending
```
Text order: digits < CAPITAL < small letters. Natural sort (`"Test 10"` vs `"Test 2"`): `localeCompare(b, undefined, { numeric: true })` (preview).
⚠️ `sort` **original badalta hai** aur wahi array return karta hai. `toSorted` = nayi copy (Node 20+).

🎭 Sorted-column test:
```js
const expected = pagePrices.toSorted((a, b) => a - b);   // ✅ toSorted, sort NAHI
console.log(pagePrices.join() === expected.join());
```
`sort` lagaya → `expected` aur `pagePrices` **same array** → hamesha `true` → bug chhup gaya. (`===` arrays pe kyun nahi → 1.11.)

## 10. Mutating vs non-mutating
- **Original badalte hain:** `push`, `pop`, `unshift`, `shift`, `splice`, `sort`, `arr[i] = ...`
- **Naya / value dete hain:** `slice`, `concat`, spread, `map`, `filter`, `reduce`, `find`, `findIndex`, `some`, `every`, `includes`, `indexOf`, `join`, `toSorted`

---

## ✅ Final Knowledge Check: Questions & Answers (4/5 + Bonus 2/3)

**Q1.** (a) *(Corrected)* `login 3 logout`: `shift` **hataya item** return karta hai, toh `first = "login"` (array nahi). (b) `undefined` (index 3 nahi hai, error nahi). (c) `[ 'search', 'cart' ]` aur `[ 'cart', 'logout' ]`: `slice` copy, `splice` original se kaata.

**Q2.** `[ false, true, true ]`, `[ 'search', 'cart' ]`, `undefined`. (d) *(Corrected)* `map` ne callback ka **return** (true/false) tokri mein daala; `filter` ne true wale **original objects** daale, phir `map` ne `name` nikaala. `forEach` → `undefined`.

**Q3.** (a) `undefined`, `true`, `false`. (b) `true`, `false`: `every` ko koi false nahi mila, `some` ko koi true nahi mila. (c) `messages.every((m) => m !== "Error")` → `No error? false` *(Guess/Actual/reason skipped)*. "Koi bhi Error nahi" = har message Error se alag → `every` (ya `!messages.some((m) => m === "Error")`).

**Q4.** (a) `Total: 900 | Matches page? true`. Trace: 0→400, 400→600, 600→900 *(round 2 acc column mein typo 300 likha, bracket mein 600 sahi)*. (b) `cart.filter((ci) => ci.qty > 1).reduce((acc, item) => acc + item.price * item.qty, 0)` → `600`.

**Q5.** (a) `[ 100, 25, 3, 5 ]`: text compare, `"1"` sabse chhota. (b) `Sorted? true` (bug ke baawajood): `sort` ne `pagePrices` hi badal diya, `expectedPrices` = same array ("bas label badla"). Fix: `toSorted` → `Sorted? false` ✅.

**Bonus.** `[ 1200, 0, 450 ]` ✅, `badPrices` = `[ 0 ]` ✅. *(Corrected)* `allPositive = pagePriceNums.length > 0 && pagePriceNums.every((p) => p > 0)` → `false`. `filter` wala version `[1200, 450]` deta hai (truthy) → test galat PASS, 0 chhup gaya.

**Habit:** Guess → Actual (exact) → ✅/❌ → Why apne shabdon mein. Har sub-part bharo. True/false sawaal → `some`/`every`, items chahiye → `filter`.
