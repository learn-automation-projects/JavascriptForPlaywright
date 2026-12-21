// ============================================================
// Lesson 1.13 – REVISION (Modules) – har concept Playwright scenario mein
// Folder: lesson-13\10-revision   Run: node r0-revision.js
// Files: r1-config.js · r2-users.js · r3-legacy-helpers.cjs · r4-LoginPage.js · r5-pages-index.js · r6-users.json
// ============================================================

// ---------- SAARE imports UPAR (ESM: file chalne se PEHLE check hote hain) ----------
import config, { ENV, TIMEOUT as timeoutMs } from "./r1-config.js"; // default + named + rename (as)
import * as configModule from "./r1-config.js";                        // sab ek object mein
import { adminUser, createUser } from "./r2-users.js";                 // named
import * as usersAgain from "./r2-users.js";                           // same file dobara (cache)
import legacy from "./r3-legacy-helpers.cjs";                          // CJS file → module.exports = default
import { createLoginPage } from "./r5-pages-index.js";                // barrel se
import { readFileSync } from "node:fs";                                // built-in (node:)
import path from "node:path";                                         // built-in, default import

console.log("========== 1) Module = apna scope ==========");
// r1 mein `secretToken` hai, par export nahi hua
console.log("typeof secretToken:", typeof secretToken);
// secretToken export nahi hua, isliye yahan typeof → undefined.

console.log("keys jo bahar aayi:", Object.keys(configModule));
// Bahar sirf ENV, TIMEOUT, default aaye. Default ek default naam ka export hi hai (Step 5).
// 🎯 Framework: login.spec.ts aur cart.spec.ts dono mein `const user` – koi clash nahi.

console.log("\n========== 2) Named vs default ==========");
console.log("default config:", config);
// Bahar sirf ENV, TIMEOUT, default aaye. Default ek default naam ka export hi hai (Step 5).

console.log("named ENV:", ENV, "| renamed timeoutMs:", timeoutMs);
// named ENV: staging | renamed timeoutMs: 30000

// 🎯 Framework: `export default defineConfig({...})` (playwright.config.ts) = default
//              `import { test, expect } from "@playwright/test"` = named

console.log("\n========== 3) CommonJS file (purana code) ==========");
console.log("legacy:", legacy);
console.log("price:", legacy.formatPrice(499));
// legacy: { formatPrice: [Function: formatPrice] }
// price: Rs. 499.00

// 🎯 Framework: purane JS projects mein `module.exports = defineConfig({...})` + `require(...)`.
//    ESM se CJS file import karo to `module.exports` wala object DEFAULT ban ke aata hai.

console.log("\n========== 4) Built-ins + import.meta.dirname ==========");
const usersPath = path.join(import.meta.dirname, "r6-users.json"); // cd kahin se bhi ho, sahi path
const jsonUsers = JSON.parse(readFileSync(usersPath, "utf8"));
console.log("file:", path.basename(usersPath), "| users:", jsonUsers.length, "| 2nd:", jsonUsers[1].email);
// file: r6-users.json | users: 2 | 2nd: viewer@test.com

// 🎯 Framework: test-data/*.json padhna, storageState / auth file ka path banana.

console.log("\n========== 5) Cache – same object ==========");
console.log("same adminUser?", adminUser === usersAgain.adminUser);
// same adminUser? true

// ❌ shared object badalna = sab files ko badla hua milega (flaky)
// ✅ apni copy: factory ya spread
const viewer = createUser();
const editor = createUser({ role: "editor" });
console.log("factory:", viewer.role, editor.role, "| same?", viewer === editor);
console.log("adminUser safe:", adminUser.role);
// factory: viewer editor | same? false
// adminUser safe: admin

// 🎯 Framework: test data factory `createUser({ role: "admin" })`; shared `export const` ko mutate mat karo.

console.log("\n========== 6) Mini framework – fake test + Page Object (barrel se) ==========");
function test(title, callback) {
  console.log(`▶ TEST: ${title}`);
  const page = {
    goto: (url) => console.log(`  page.goto  → ${url}`),
    fill: (sel, val) => console.log(`  page.fill  → ${sel} = ${val}`),
    click: (sel) => console.log(`  page.click → ${sel}`),
  };
  callback({ page }); // fixtures object
  console.log("✔ done");
}

test("admin can login", ({ page }) => {
  const loginPage = createLoginPage(page);
  loginPage.open();
  loginPage.login(adminUser);
});
// ▶ TEST: admin can login
//   page.goto  → https://staging.shop.com/login
//   page.fill  → #email = admin@test.com
//   page.click → #login-btn
// ✔ done

// 🎯 Framework: tests/login.spec.ts → import { LoginPage } from "../pages"; (barrel) + fixtures ({ page }).

/*
====================================================================================================
🧾 ONE-PAGE SUMMARY – Lesson 1.13 Modules
====================================================================================================
| Topic              | CommonJS (purana)                       | ES Modules (naya, Playwright)                     |
|--------------------|-----------------------------------------|---------------------------------------------------|
| package.json       | "type": "commonjs" (default) / .cjs     | "type": "module" / .mjs                           |
| Rakhna (export)    | module.exports = { a } / exports.a = a  | export const a / export { a } / export default x  |
| ⚠️ Trap             | exports = { a } → {} (label hata)       | ek file mein 2 default → SyntaxError              |
| Uthana (import)    | const { a } = require("./x")            | import { a } from "./x.js"                        |
| Rename             | { a: b }  (colon)                       | { a as b }  (as)                                  |
| Sab ek object      | const m = require("./x")                | import * as m from "./x.js"                       |
| Default            | –                                       | import anyName from "./x.js"  ({ } NAHI)          |
| .js extension      | optional                                | ZAROORI (plain Node); .ts mein Playwright handle  |
| Missing naam       | undefined (chupchaap)                   | SyntaxError: does not provide an export named ... |
| Kab check          | line chalte waqt                        | file chalne se PEHLE (koi line nahi chalti)       |
| File ka folder     | __dirname                               | import.meta.dirname                               |

| Path kaisa                 | Kahan dhoondhta hai                                  | Example                                   |
|----------------------------|------------------------------------------------------|-------------------------------------------|
| ./ ya ../                  | apni file (import karne wali FILE ke folder se)      | "../pages/LoginPage.js"                   |
| sirf naam                  | node_modules (npm install)                           | "@playwright/test", "@faker-js/faker"     |
| node:                      | Node ke andar (built-in)                             | "node:fs", "node:path"                    |
| fs ka "file.json"          | `cd` wale folder se (⚠️ ENOENT)                       | fix: path.join(import.meta.dirname, ...)  |

| Cache (Step 7)                                                                                    |
|---------------------------------------------------------------------------------------------------|
| File PEHLI baar import → chalti hai → register mein. Dobara import → NAHI chalti → wahi object.   |
| Fayda: config ek baar, unique email generator shared. Khatra: shared object mutate → flaky test.  |
| Fix: read-only rakho, apni copy (spread / factory). Har `node` run = naya khaali cache.           |

| Framework folder       | Kya export                           | Playwright mein                                    |
|------------------------|--------------------------------------|----------------------------------------------------|
| config                 | export const config / default        | playwright.config.ts → export default defineConfig |
| test-data              | export const users / createUser()    | import { adminUser } from "../test-data/users"     |
| utils                  | export function helpers              | import { nextEmail } from "../utils/email"         |
| pages + index (barrel) | export class LoginPage / re-export   | import { LoginPage } from "../pages"               |
| tests/*.spec           | kuch nahi – sirf import + test()     | import { test, expect } from "@playwright/test"    |
*/
