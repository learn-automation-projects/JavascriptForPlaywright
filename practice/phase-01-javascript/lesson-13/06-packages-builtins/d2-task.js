// ============================================================
// Step 6 TASK – packages vs local files vs built-ins
// Folder: lesson-13\06-packages-builtins   Run: node d2-task.js
//
// Rule: saare imports UPAR (IMPORTS) mein. Apni files (./) mein `.js` zaroori, package naam mein nahi.
// Har sawaal mein: Guess → run → Actual copy → ✅ / ❌
// ✅ lagane se pehle 2 check: (1) Expected/Guess = Actual?  (2) sawaal ne jo form/naam bola tha, wahi use kiya?
// ============================================================

// ------------------------------------------------------------
// (a) Sirf socho, code nahi. Har line ke aage likho:
//     kaun si hai (local / package / built-in) + Node kahan dhoondhega (apna folder / node_modules / Node ke andar)
//
//     1. import { LoginPage } from "../pages/LoginPage.js";   → local, apna folder
//     2. import { expect } from "@playwright/test";            → package, node_modules
//     3. import fs from "node:fs";                             → built-in, Node
//     4. import { faker } from "@faker-js/faker";              → package, node_modules
//     5. import { users } from "./test-data/users.js";         → local, apna folder
//
//     Bonus soch: line 2 aur line 4 mein `.js` kyun nahi likha? (1 line)
//     Jawab: kuki vo local files nhi hai 

// ----------------- IMPORTS (b), (c) yahan likho -----------------
// (b) 3 imports:
import { faker } from "@faker-js/faker";
import { basename } from "node:path";
import { makeEmail } from "./a1-local-helper.js";
// (c) 1 import:
import {readFileSync} from "node:fs"
// ------------------------------------------------------------
// (b) Kaam: upar IMPORTS mein yeh 3 cheezein lao:
//       - `faker`      → "@faker-js/faker" package se (named)
//       - `basename`   → "node:path" se NAMED import (dhyaan: { } ke saath, default nahi)
//       - `makeEmail`  → apni file a1-local-helper.js se (named)
//     Phir neeche ki 3 lines uncomment karo.
//     Expected output: (b) janae@test.com cart.spec.ts

faker.seed(7);
const first = faker.person.firstName();
console.log("(b)", makeEmail(first), basename("tests/cart.spec.ts"));

//     Actual: (b) janae@test.com cart.spec.ts
//     ✅ / ❌:  ✅ 

// ------------------------------------------------------------
// (c) Kaam: d1-users.json file padho aur DOOSRE user ka email print karo.
//       - IMPORTS mein `readFileSync` ko "node:fs" se NAMED import karo
//       - readFileSync se "d1-users.json" padho ("utf8" ke saath) → `const text` mein rakho
//       - JSON.parse se object/array banao → `const users` mein rakho
//       - print: console.log("(c)", ______);
//     Expected output: (c) viewer@test.com
//
//     Pehle yeh batao: `text` ka typeof kya hoga, aur `users` ka Array.isArray kya hoga?
//     Guess: string, object and Array.isArray true hoga

// YOUR CODE (c):
const text = readFileSync("d1-users.json", "utf8");
const users = JSON.parse(text);

console.log("(c)", users[1].email);

//     Actual: (c) viewer@test.com
//     ✅ / ❌: ✅ 

// ------------------------------------------------------------
// (e) Ab isi file ko EK FOLDER UPAR (lesson-13) se chalao:
//       cd ..
//       node 06-packages-builtins/d2-task.js
//     Pehle yeh batao (1): (b) wali line print hogi ya nahi? (haan / nahi) -> hogi (b) janae@test.com cart.spec.ts
//     Pehle yeh batao (2): agar error aaya, to uska code kya hoga? (MODULE_NOT_FOUND / ERR_MODULE_NOT_FOUND / ENOENT): ENOENT
//     Guess: Error: ENOENT: no such file or directory,
//     Actual: (poora output nahi – (b) line + error wali `Error: ...` line copy karo):Error: ENOENT: no such file or directory, open 'D:\Playwright\practice\phase-01-javascript\lesson-13\d1-users.json'
//
//     ✅ / ❌: ✅ 
//     Why (1 line): import ne kaam kiya par readFileSync ne kyun nahi?
// import ne module ko successfully locate kar liya, lekin readFileSync() ne relative path current working directory (lesson-13) se resolve kiya, jahan d1-users.json file nahi mili, isliye ENOENT error aaya.
// ------------------------------------------------------------
