# 01 – JavaScript Fundamentals

> **Phase:** 1A · Topic sequence: see [00-complete-roadmap.md](00-complete-roadmap.md)

---

## Lesson 1.1 – Understanding Programming, JavaScript, Node.js and TypeScript

### 1. What?

**Programming** = computer ko step-by-step instructions dena, ek language mein jo machine (indirectly) samajh sake.

| Term | Simple definition | Analogy |
|---|---|---|
| **JavaScript (JS)** | A programming language. Originally made to run inside web browsers. | Ek *language* — jaise Hindi/English |
| **JS Engine (V8)** | Program that reads JS code and executes it. Chrome & Node.js both use **V8**. | Translator jo language ko machine instructions mein badalta hai |
| **Browser** | One *runtime* for JS. Gives extra objects: `window`, `document`, DOM. | Ek "ghar" jahan JS rehta hai |
| **Node.js** | Another *runtime* for JS — runs JS **outside the browser** (terminal/server). Gives `fs` (files), `process`, `http`, etc. | JS ka doosra "ghar" — computer ke andar directly |
| **npm** | Node Package Manager — downloads libraries (packages) like Playwright. | App store for code |
| **TypeScript (TS)** | JavaScript + **types**. A *superset* of JS. TS code is compiled ("transpiled") to plain JS before running. | JS with a spell-checker + grammar-checker |
| **Playwright** | A Node.js library + test runner (by Microsoft) that controls real browsers (Chromium, Firefox, WebKit) for automation/testing. | Robot jo browser ko chalaata hai |

### 2. Why do we need all of these?

- **Why JavaScript?** Web ki native language hai. Playwright khud Node.js mein likha gaya hai, isliye JS/TS ke saath sabse natural fit hai (Playwright Python, Java, .NET mein bhi available hai, but `@playwright/test` runner — fixtures, projects, sharding, UI mode — sirf JS/TS mein hai).
- **Why Node.js?** Tests terminal/CI server pe chalte hain, browser tab ke andar nahi. Node.js JS ko browser ke bahar run karta hai aur files, network, processes ko access deta hai.
- **Why TypeScript?** Bade framework (100s of files, 10+ engineers) mein JS ki galtiyan runtime pe pata chalti hain — test 20 min chalke fail hota hai. TS woh galtiyan **likhte waqt hi** editor mein dikha deta hai (typo in method name, wrong argument type, missing property). Plus autocomplete = faster coding.
- **Why Playwright?** Modern, fast, auto-waiting, multi-browser, built-in API testing, tracing, parallel execution — free & open source.

### 3. Where (real projects)?

```
You write:  tests/login.spec.ts   (TypeScript)
               │
               ▼   Playwright Test compiles TS → JS internally (no manual tsc step)
            JavaScript
               │
               ▼   Runs inside Node.js (V8 engine)
          Playwright library
               │
               ▼   Sends commands over a protocol (CDP for Chromium, Playwright's own protocol for Firefox/WebKit)
          Real browser (Chromium / Firefox / WebKit)
               │
               ▼
          Your application under test (Admin Portal, Customer Portal…)
```
Enterprise project mein: CI server (GitHub Actions) → Node.js install → `npm ci` → `npx playwright test` → report publish. Har step mein yeh sab tools involved hain.

### 4. How does it work internally?

1. **You write source code** (`hello.js`) – plain text.
2. **`node hello.js`** – Node.js starts a process, gives the file to the **V8 engine**.
3. **V8 parses** the code → builds an internal structure (AST) → compiles to bytecode → hot code gets **JIT-compiled** (Just-In-Time) to machine code.
4. **Node.js adds APIs** that V8 alone doesn't have: file system, network, timers, `process` — implemented in C++ and the **libuv** library (which handles async I/O & the **event loop** — Lesson 1.16).
5. **TypeScript** adds one step *before* all this: `TS --(compile, types erased)--> JS`. **Types do not exist at runtime.** They only help you while writing code.

> 🔑 Key insight: *TypeScript = compile-time safety. JavaScript = what actually runs.* Isliye TS seekhne se pehle JS samajhna zaroori hai — runtime behaviour (async, closures, `this`) JS ka hi hota hai.

### 5. Syntax (first look)

```js
// JavaScript
const name = 'Shubham';
console.log('Hello ' + name);
```
```ts
// TypeScript – same code + a type annotation
const name: string = 'Shubham';
console.log('Hello ' + name);
```
Comments: `// single line` and `/* multi line */`. Statements usually end with `;` (optional in JS, but we'll use them consistently — Prettier will enforce later).

### 6. Basic runnable example

**File:** `D:\Playwright\practice\phase-01-javascript\lesson-01\hello.js`

```js
console.log('Hello from JavaScript running on Node.js!');
console.log('Node.js version :', process.version);
console.log('Operating system:', process.platform);

const totalTests = 10;
const passedTests = 8;
const passRate = (passedTests / totalTests) * 100;

console.log(`Pass rate       : ${passRate}%`);

if (passRate === 100) {
  console.log('Status          : ✅ All tests passed');
} else {
  console.log('Status          : ❌ Some tests failed');
}
```

**Line by line:**
| Line | Explanation |
|---|---|
| `console.log(...)` | Prints to terminal. Testing mein debugging ka sabse basic tool. |
| `process.version` | Node-only object → browser mein `process is not defined` error aayega. Proof ki hum Node runtime mein hain. |
| `const totalTests = 10;` | `const` = value jo dobara assign nahi hogi (Lesson 1.3 mein detail). |
| `` `Pass rate : ${passRate}%` `` | Template literal — backticks + `${}` se variable insert. |
| `if / else` | Decision making — Lesson 1.6. Tests mein bhi yahi logic: pass/fail. |

**Run (from `D:\Playwright`):**
```bash
node practice/phase-01-javascript/lesson-01/hello.js
```

**Expected output** (version will match your active Node):
```
Hello from JavaScript running on Node.js!
Node.js version : v22.23.2
Operating system: win32
Pass rate       : 80%
Status          : ❌ Some tests failed
```

### 7. Real-world example (enterprise framework preview)

Yahi concepts real framework mein aise dikhte hain (abhi samajhna nahi hai, sirf pehchaanna hai):
```ts
// tests/admin/property.spec.ts  (Phase 10 preview)
import { test, expect } from '@playwright/test';         // import → Lesson 1.13

test('admin can view properties', async ({ page }) => {  // arrow fn + async → 1.8, 1.15
  await page.goto(process.env.ADMIN_URL!);               // process.env → Node.js runtime
  await expect(page.getByRole('heading', { name: 'Properties' })).toBeVisible();
});
```
Notice: `process.env` (Node), `async/await` (JS), `!` (TypeScript non-null assertion), `page`/`expect` (Playwright). **Ek line mein chaaron layers.**

### 8. Common beginner mistakes
1. **Thinking JS and Java are related.** Naam ka marketing coincidence hai — bilkul alag languages.
2. **Thinking TypeScript runs directly.** Browser/Node TS nahi samajhte (Node 22.6+/23+ can strip simple types experimentally, but Playwright compiles TS for you anyway). Types runtime pe gayab ho jaate hain.
3. **Using browser objects in Node** (`document`, `window`) → `ReferenceError`. Playwright mein page ke andar ka code `page.evaluate()` mein chalta hai — yeh confusion Phase 2 mein bahut common hai.
4. **Skipping JS and jumping to Playwright.** 80% Playwright bugs actually JS bugs hote hain — missing `await`, wrong scope, unhandled promise.
5. **Using an old Node version** (like v16) — modern Playwright install hi nahi hoga.

### 9. Best practices
- Use an **even-numbered LTS** Node (22 or 24). Manage versions with **nvm** (Windows: nvm-windows).
- One project = one pinned Node version (later: `.nvmrc` + `engines` in `package.json`).
- Learn JS runtime behaviour first, then add TS types on top.
- Run code often in small pieces — don't write 100 lines then run.

### 10. Interview questions
1. What is the difference between JavaScript and Node.js?
2. What is V8? Where is it used?
3. Why use TypeScript when browsers/Node run only JavaScript?
4. Do TypeScript types exist at runtime? What does that imply for validating API responses? *(Hint: runtime schema validation — Phase 5E)*
5. Playwright supports JS/TS, Python, Java and .NET. Why is TS the most common choice for Playwright frameworks?

### 11. Practice task 🏋️
**File:** `D:\Playwright\practice\phase-01-javascript\lesson-01\about-me.js` (you create it)

Write a program that prints:
1. Your name and current role (store each in a `const`).
2. Your Node.js version and OS using `process`.
3. A variable `lessonsCompleted = 1` and `totalLessons = 20`, print progress percentage of Phase 1A.
4. If progress is **less than 50%** print `"Keep going 💪"`, else print `"Halfway there 🚀"`.
5. **Bonus:** Try `console.log(document)` in the same file, run it, read the error carefully, and explain **why** it fails in one line (as a comment).

Run with:
```bash
node practice/phase-01-javascript/lesson-01/about-me.js
```

### 12. Solution
_Will be provided after you attempt it (or ask for it)._

### 13. Knowledge check ✅
Answer in your own words (Hinglish is fine):
1. JavaScript, V8 aur Node.js — teeno mein kya difference hai?
2. TypeScript code run hone se pehle kya hota hai? Types runtime pe exist karte hain ya nahi?
3. `process.version` browser console mein kyun kaam nahi karega?
4. Playwright test likhne ke liye kaun-kaun si layers involved hain (bottom to top)?
5. Node 16 pe modern Playwright kyun nahi chalega aur fix kya hai?

### Related topics
Lesson 1.2 (Node/nvm setup, npm, package.json) · Lesson 1.15–1.16 (async & event loop) · Phase 2 Lesson 3.1 (Playwright architecture)
