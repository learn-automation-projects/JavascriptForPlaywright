// LONG barrel vs SHORT barrel – kya same cheez dete hain?
import * as longBarrel from "../pages/index-long.js";
import * as shortBarrel from "../pages/index.js";

console.log("long :", Object.keys(longBarrel));
console.log("short:", Object.keys(shortBarrel));
console.log("same function?", longBarrel.createLoginPage === shortBarrel.createLoginPage);

/*
📖 Samjho (Step 9B – LONG vs SHORT barrel)
- Dono barrels same naam dete hain, aur function bhi BILKUL same (true).
- Dono ne LoginPage.js se hi liya, aur woh file EK hi baar chali (cache – Step 7).
- Barrel sirf ek RAASTA hai – copy nahi banata.
*/

/*
🧾 Short summary (Step 9) – mini framework (Playwright jaisa structure)

| Folder / file              | Kya export karta hai                          | Kaun import karta hai                    |
|----------------------------|-----------------------------------------------|------------------------------------------|
| config.js                  | export const config = { baseURL, timeout }    | pages, tests                             |
| test-data/users.js         | export const adminUser, viewerUser (sirf padho) | tests                                  |
| utils/email.js             | createEmailGenerator (closure) + nextEmail    | tests (nextEmail sab files mein shared)  |
| utils/fake-playwright.js   | test(title, callback) → callback({ page })    | tests  (asli: "@playwright/test")        |
| pages/LoginPage.js         | createLoginPage(page) → { open, login }       | tests (via barrel)                       |
| pages/index.js (barrel)    | export { createLoginPage } from "./LoginPage.js" | tests: import { ... } from "../pages/index.js" |
| tests/*.spec.js            | kuch nahi – sirf import + test(...)           | run-all.js (asli: npx playwright test)   |

| Barrel                     | Code                                                                     |
|----------------------------|--------------------------------------------------------------------------|
| LONG                       | import { createLoginPage } from "./LoginPage.js";  export { createLoginPage }; |
| SHORT (re-export)          | export { createLoginPage } from "./LoginPage.js";                        |
| Fayda                      | tests mein N import lines → 1 line: import { a, b } from "../pages/index.js" |

📌 Page Object = page ke selectors + actions EK jagah. Selector badla → sirf pages/ file badlo, saare tests bach gaye.
📌 Test file mein koi URL / password / selector hard-coded nahi – sab import se.
📌 Paths: tests/ se `../`, root (run-all.js) se `./`. Plain Node ESM mein `.js` zaroori.
📌 Asli Playwright TS: import { test, expect } from "@playwright/test"; export class LoginPage { ... } (classes 1.19);
   async ({ page }) + await (1.15); `.ts` imports mein extension nahi likhte.
*/
