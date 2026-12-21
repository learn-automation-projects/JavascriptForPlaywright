# Lesson 1.13 – Modules: CommonJS vs ES Modules, named vs default, `package.json` `"type"`

> Phase 1A · Completed: 2026-11-26 · Practice files: `practice/phase-01-javascript/lesson-13/` (01–09 steps + `10-revision/` + `11-knowledgeCheck/`; har demo file ke end mein 📖 Samjho, har step ki aakhri demo file mein Short summary)

🏢 Company ke departments:
- **File = department.** Andar ka sab **private** hai (apna scope).
- **`export`** = bahar bhejne ki **list**. Jo list mein nahi, wo bahar nahi jaata.
- **`import` / `require`** = dusre department se cheez **mangwana**.
- **Module cache** = ek hi **register**: har department sirf **ek baar** khulta hai, aur sab ko **wahi** cheez milti hai.

---

## 1. Modules kyun?
- Har file ka **apna scope** hota hai. Ek file ka `const` dusri file mein nahi dikhta (`ReferenceError: x is not defined`).
- Fayde: naam takraate nahi (`baseURL` 2 jagah chalega), cheez ek jagah likho aur sab jagah use karo, aur jo export nahi kiya wo private rehta hai (`secretToken`).

## 2. CommonJS (CJS): `require` / `module.exports`
```js
// LONG
module.exports = { baseURL: baseURL, timeout: timeout };
// SHORT
module.exports = { baseURL, timeout };
exports.slugify = slugify;              // property jodna = OK

const config = require("./config.js");           // poora object
const { baseURL } = require("./config.js");      // destructure
const { slugify: toSlug } = require("./h.cjs");  // rename (colon)
```
⚠️ **Trap:** `exports = { ... }` kaam **nahi** karta. Isse sirf local label badalta hai, jabki asli box `module.exports` hai. `require` hamesha **`module.exports`** lautata hai.
- `require` mein `.js` lagana optional hai (CJS khud dhoondh leta hai).

## 3. Paths: `./` vs `../`
- `./` = **is file** ka folder. `../` = ek folder upar.
- `import`/`require` path **file ke hisaab se** resolve hota hai, terminal ke **cwd** se nahi.
- Galat path pe: CJS → `Error: Cannot find module './x'` (`code: 'MODULE_NOT_FOUND'`, + **Require stack**). ESM → `ERR_MODULE_NOT_FOUND`.

## 4. ES Modules (ESM): named export / import
```js
// package.json → "type": "module"   (ya file ka naam .mjs)
export const baseURL = "https://qa.shop.com";          // inline
const timeout = 5000;
export { timeout };                                    // list

import { baseURL, timeout } from "./config.js";        // naam EXACT, { } zaroori
import { baseURL as url } from "./config.js";          // rename = `as` (colon nahi)
import * as config from "./config.js";                 // sab ek object mein
```
- ESM mein local file ka **`.js` zaroori** hai. Bina extension ke → `ERR_MODULE_NOT_FOUND`.
- Galat naam → `SyntaxError: The requested module './x.js' does not provide an export named 'y'`. Yeh error **koi line chalne se pehle** aata hai.

| `"type"` (package.json) | `.js` file | `.mjs` | `.cjs` |
|---|---|---|---|
| nahi / `"commonjs"` | CJS | ESM | CJS |
| `"module"` | ESM | ESM | CJS |

## 5. Default export
```js
export default function report(name, status) { ... }   // file mein SIRF 1 default
export const PASS = "PASS";                             // named saath mein chal sakte hain

import makeReport, { PASS, FAIL as FAILED } from "./reporter.js";   // default (bina { }) + named ({ })
```
- Default ka naam import karne wala **kuch bhi** rakh sakta hai (`makeReport`). Default bas "default" naam ka export hai.
- ⚠️ `import { report }` (default ko `{ }` ke saath) → `does not provide an export named 'report'`.
- ⚠️ `import PASS from` (named ko bina `{ }`) → named nahi, **default** milta hai (yahan function), aur koi error nahi aata.
- ⚠️ 2 `export default` → `SyntaxError: Identifier '.default' has already been declared`.
- **Named > default:** typo turant pakda jaata hai, autocomplete milta hai, aur naam sab jagah same rehta hai.

## 6. Packages vs local files vs built-ins
```js
import { helper } from "./helper.js";          // local → ./ ya ../ se shuru
import { faker } from "@faker-js/faker";       // package → node_modules mein dhoondha
import { readFileSync } from "node:fs";        // built-in → node: prefix
import path from "node:path";
```
- Package install nahi hai → `ERR_MODULE_NOT_FOUND: Cannot find package '@faker-js/faker'`.
- `fs` ke paths **cwd** ke hisaab se chalte hain (`ENOENT`). File ke hisaab se path chahiye to:
```js
const users = JSON.parse(readFileSync(path.join(import.meta.dirname, "test-data", "users.json"), "utf8"));
```
- `readFileSync` bina `"utf8"` ke **Buffer** deta hai, string nahi. Encoding ki spelling galat ho (`"uft-8"`) to → `ERR_INVALID_ARG_VALUE`.
- CJS mein `__dirname` / `__filename`. ESM mein `import.meta.dirname` / `import.meta.filename` (Node 20.11+).

## 7. Module cache
- Ek `node` run mein har file **sirf 1 baar** chalti hai. Uske baad sab ko **wahi same object** milta hai (`require.cache` mein dekh sakte ho).
- Ek test ne shared object badla → dusre test ko **badli hui value** milti hai. File disk pe nahi badalti, sirf **memory** wala object badalta hai.
- Natija: **order-dependent / flaky** tests (**shared mutable state**).
```js
settings.headless = false;                               // ❌ shared object badla
const debugSettings = { ...settings, headless: false };  // ✅ apni copy
export const createConfig = () => ({ retries: 2 });      // ✅ factory: har baar naya object
```

## 8. Common errors (kab aata hai)
| Error | Kab |
|---|---|
| `SyntaxError: Cannot use import statement outside a module` | CJS file mein `import` likha. **Kuch nahi chalta** |
| `ReferenceError: require is not defined in ES module scope` | ESM mein `require`. **Runtime** pe aata hai, pehle ki lines chal jaati hain |
| `ReferenceError: __dirname is not defined in ES module scope` | ESM mein `__dirname`. Iski jagah `import.meta.dirname` |
| `does not provide an export named 'x'` | Naam galat hai / default ko `{ }` ke saath import kiya |
| `ERR_MODULE_NOT_FOUND` Cannot find module / package | Path galat, `.js` nahi lagaya, ya package install nahi |
- **ESM ke saare imports pehle load aur run hote hain**, uske baad file ki pehli line chalti hai. Isliye imported file ka `console.log` sabse pehle aata hai.
- `require(esm)` Node 22+ mein chalta hai (Node 16 mein `ERR_REQUIRE_ESM`). Isi wajah se 1.2 mein `require("@faker-js/faker")` (v10 ESM) chal gaya tha.

## 9. Mini framework (Playwright jaisa)
```
config.js · test-data/users.js · utils/fake-playwright.js · pages/LoginPage.js · pages/index.js (barrel) · tests/*.spec.js · run-all.js
```
```js
export { createLoginPage } from "./LoginPage.js";          // barrel = re-export (1 line)
import { createLoginPage, createCartPage } from "../pages/index.js";   // ek jagah se sab
import "./a1-login.spec.js";                                // side-effect import: sirf chalao
test("user can login", ({ page }) => { ... });             // fixtures destructure
```
Asli Playwright (TypeScript) mein:
```ts
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages";            // .ts mein extension NAHI, index apne aap
export default defineConfig({ ... });            // playwright.config.ts
export class LoginPage { ... }                   // class (1.19), async/await (1.15)
```

---

## ✅ Final Knowledge Check: Questions & Answers (3.75/5 + Bonus ✅)

**Q1 (CJS trap).** `exports.slugify = slugify; exports = { version: "2.0" }; module.exports.retries = 2;` → `(a) { slugify: [Function: slugify], retries: 2 }`, `(b) undefined`. `exports = {}` ne sirf local label badla, `module.exports` wahi raha. `retries` seedha `module.exports` pe juda. (c) `const { slugify: toSlug } = require("./q1-helpers.cjs");` → `(c) login-page-test`.

**Q2 (default + named).** `import makeReport, { PASS, FAIL as FAILED } from "./q2-reporter.js";` → `[PASS] login test`, `[FAIL] cart test`. (b) `import { report }` → `SyntaxError: The requested module './q2-reporter.js' does not provide an export named 'report'`. `report` sirf default function ka andar ka naam hai, named exports sirf `PASS`/`FAIL` hain. (c) `import PASS from` (bina `{ }`) → `function`, `[OK] smoke test`. Developer ko string `"PASS"` chahiye thi, par mila **default export** (report function). *(Learner ne (c) ka Why khaali chhoda.)*

**Q3 (paths, `q3/tests/` se `q3/utils/`).** L1 `../utils/q3-runid.js` chalega · L2 `./utils/...` → ERR_MODULE_NOT_FOUND (`q3\tests\utils\...` dhoondha) · L3 bina `.js` → ERR_MODULE_NOT_FOUND · L4 `@faker-js/faker` → Cannot find package · L5 `node:path` chalega. Output `(b) RUN-007 q3-task.js`. (c) Parent folder se chalao to bhi **same output** aata hai, kyunki import path **file ke hisaab se** resolve hota hai (cwd nahi). *(Learner ne L1/L5 uncomment karne ki jagah nayi lines likhi, aur Why vague tha.)*

**Q4 (cache).** `>> q4-settings.js loaded` **1** baar. Smoke mein `headless = false`, kyunki cache ki wajah se same object mila aur debug ne usi ko badla. Order ulta ho to `true` aata hai → **order-dependent (flaky)** test. Fix: `const debugSettings = { ...settings, headless: false };` → smoke `headless = true | expected = true`.

**Q5 (mini framework).** Barrel `export { createCheckoutPage } from "./CheckoutPage.js";`. Imports: `{ test }` ← `./utils/fake-playwright.js`, `{ createCheckoutPage }` ← `./pages/index.js`, `{ readFileSync }` ← `"node:fs"`, `path` ← `"node:path"`.
`const order = JSON.parse(readFileSync(path.join(import.meta.dirname, "test-data", "order.json"), "utf8"));`
*(Learner ki line mein `"uft-8"` bracket ke bahar `JSON.parse` mein chala gaya tha, isliye Buffer bana aur test **luck se** pass hua. Output sahi ≠ code sahi.)* (e) `import { test, expect } from "@playwright/test";` + `import { CheckoutPage } from "../pages";` (`.ts` mein extension nahi).

**Bonus.** Output: `B0 config loaded` → `B1 start` → `B2 staging 2` → `ReferenceError: __dirname is not defined in ES module scope` (B4 nahi chala). Imports pehle chalte hain (B0). ReferenceError **runtime** pe aata hai, isliye uske pehle ki lines chal gayi. Fix: `console.log("B3", import.meta.dirname);` (purana tareeka: `fileURLToPath(import.meta.url)` + `dirname`).

**Habit:** Why mein **kya hua + kyun hua** dono likho, sirf ek shabd ("cache") nahi. Koi slot (Why / ✅ / nayi line) khaali mat chhodo. Output match hone ke baad bhi line ek baar padho (brackets, spelling). "Uncomment karo" likha ho to uncomment karo, nayi line mat likho.
