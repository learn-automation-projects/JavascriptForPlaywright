// ⚠️ Named export (BASE) ko { } ke BINA import kiya
import BASE from "./c3-only-named.js";

console.log(BASE);

// file:///D:/Playwright/practice/phase-01-javascript/lesson-13/05-esm-default/c4-trap-named-without-braces.js:2
// import BASE from "./c3-only-named.js";
//        ^^^^
// SyntaxError: The requested module './c3-only-named.js' does not provide an export named 'default'

/*
🧾 Short summary (Step 5) – default export

| Baat                     | Code                                              | Yaad rakho                                   |
|--------------------------|---------------------------------------------------|----------------------------------------------|
| Default – LONG           | const loginPage = {...};  export default loginPage; | file ki "main" cheez, sirf EK               |
| Default – SHORT          | export default { ... }                            | naam ki zaroorat nahi                        |
| Default import           | import loginPage from "./a1-login-page-long.js"   | { } NAHI, naam KUCH BHI (LP, xyz...)         |
| Default + named mix      | import request, { BASE, TIMEOUT } from "./b1-api.js" | default pehle, phir comma, phir { }       |
| default asal mein        | import * as api → { ..., default: [Function] }    | `default` naam ka ek export hi hai           |
| ⚠️ Default ko { } se      | import { loginPage } from "./a1-..."              | does not provide an export named 'loginPage' |
| ⚠️ Named ko bina { }      | import BASE from "./c3-only-named.js"             | does not provide an export named 'default'   |
| Typo in default naam     | import loginPge from ...                          | koi error NAHI → team mein naam bikharte hain |

📌 Pehchaan: { } hai → NAMED (naam export jaisa hi).  { } nahi → DEFAULT (naam aapka).
📌 Teams named export prefer karti hain: naam fix (typo pe turant error), search + autocomplete easy, rename safe.
📌 Playwright mein: playwright.config.ts → export default defineConfig({...})  (default)
                   import { test, expect } from "@playwright/test"; export class LoginPage {...}  (named)
*/
