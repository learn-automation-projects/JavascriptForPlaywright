// ESM mein __dirname ki jagah: import.meta
import { readFileSync } from "node:fs";
import path from "node:path";

console.log("import.meta.filename:", import.meta.filename); // = __filename
console.log("import.meta.dirname :", import.meta.dirname);  // = __dirname

// Step 6 ka ENOENT fix: path ko is FILE ke folder se jodo (cd se nahi)
const usersPath = path.join(import.meta.dirname, "b3-users.json");
const users = JSON.parse(readFileSync(usersPath, "utf8"));
console.log("users:", users.length, "→", users[0].email);

/*
🧾 Short summary (Step 8) – Module errors CHEAT SHEET (Step 3–8 ke saare)

| # | Galti                                   | Error (message ki pehchaan)                                         | Fix                                              |
|---|-----------------------------------------|---------------------------------------------------------------------|--------------------------------------------------|
| 1 | CJS folder mein `import`                | SyntaxError: Cannot use import statement outside a module           | "type": "module" ya .mjs                         |
| 2 | ESM folder mein `require`               | ReferenceError: require is not defined in ES module scope           | import use karo ya .cjs                          |
| 3 | ESM mein `__dirname` / `__filename`     | ReferenceError: __dirname is not defined in ES module scope         | import.meta.dirname / import.meta.filename       |
| 4 | ESM mein `.js` bhool gaye               | ERR_MODULE_NOT_FOUND: Cannot find module '...c1-config' + Did you mean "./c1-config.js"? | path mein .js likho     |
| 5 | Galat relative path (CJS)               | Error: Cannot find module './utils/...' · code: 'MODULE_NOT_FOUND'  | ./ vs ../ check karo (FILE ke folder se)         |
| 6 | Package install nahi / naam typo        | ERR_MODULE_NOT_FOUND: Cannot find PACKAGE '@playwright/test'        | npm install / spelling                           |
| 7 | Naam export hi nahi hua (named)         | SyntaxError: ... does not provide an export named 'guestUser'       | export karo / spelling theek karo                |
| 8 | Default ko { } se                       | ... does not provide an export named 'loginPage'                    | { } hatao                                        |
| 9 | Named ko bina { } (file mein default nahi) | ... does not provide an export named 'default'                   | { } lagao                                        |
| 10| CJS se ESM require (Node < 22)          | ERR_REQUIRE_ESM                                                     | Node 22+ ya ESM pe shift                         |
| 11| fs ka relative path, galat folder se run | Error: ENOENT: no such file or directory                           | path.join(import.meta.dirname, "file.json")      |

📌 Silent (error nahi, bas galat value): CJS mein missing naam → undefined · `exports = {}` → {} · default import mein typo → koi error nahi.
📌 SyntaxError (1, 7, 8, 9) → koi line nahi chalti.  ReferenceError (2, 3) → upar ki lines chal jaati hain.
📌 Extension: .mjs = hamesha ESM, .cjs = hamesha CommonJS (package.json ignore).
📌 Playwright mein: config/test-data paths ke liye path.join(import.meta.dirname, ...) ya TS mein __dirname (Playwright TS ko handle karta hai).
*/
