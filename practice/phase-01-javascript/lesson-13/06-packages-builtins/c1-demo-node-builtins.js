// Node ke built-in modules – install nahi karne padte
import { readFileSync } from "node:fs"; // fs = file system (files padhna/likhna)
import path from "node:path";           // path = file ke raaste (paths) banana

// node:fs – package.json padho (text) → object banao (JSON.parse)
const text = readFileSync("package.json", "utf8");
const pkg = JSON.parse(text); // create object and JSON.stringify() me string banata hai

console.log("name :", pkg.name);
console.log("type :", pkg.type);

// node:path – paths ke tukde
const file = "tests/login.spec.ts";
console.log("basename:", path.basename(file)); // sirf file ka naam
console.log("extname :", path.extname(file));  // sirf extension
console.log("join    :", path.join("test-data", "users.json"));


// name : lesson-13-packages-builtins
// type : module
// basename: login.spec.ts
// extname : .ts
// join    : test-data\users.json


// Samjho:

// readFileSync("package.json", "utf8") file ko text ki tarah padhta hai. 
// "utf8" ka matlab hai "normal text ki tarah padho".

// JSON.parse(text) us text ko object bana deta hai (1.11 ke JSON.stringify ka ulta). 
// Isi tarah Playwright mein test-data/users.json padhte hain.

// path.basename → file ka naam, path.extname → extension, path.join → tukdon ko sahi slash ke saath jodna.







/*
🧾 Short summary (Step 6) – packages vs local files vs built-ins

| Path kaisa hai                  | Example                                   | Node kahan dhoondhta hai                        |
|---------------------------------|-------------------------------------------|-------------------------------------------------|
| ./ ya ../ se shuru              | import { makeEmail } from "./a1-local-helper.js" | apni file (is file ke folder se)          |
| Sirf naam (bina ./)             | import { faker } from "@faker-js/faker"   | node_modules\ (npm install wala package)        |
| node: se shuru                  | import path from "node:path"              | Node ke andar (built-in) – install nahi         |
| ⚠️ Package install nahi           | import { test } from "@playwright/test"   | Cannot find package '...' · ERR_MODULE_NOT_FOUND |
|                                 |                                           | → fix: npm install (package.json wale folder mein) |

| Built-in   | Kaam                               | Example                                        |
|------------|------------------------------------|------------------------------------------------|
| node:fs    | files padhna / likhna              | readFileSync("package.json", "utf8")           |
| node:path  | paths banana / todna               | path.join("test-data", "users.json") → test-data\users.json (Windows) |
|            |                                    | path.basename(...) → login.spec.ts, path.extname(...) → .ts |

📌 import ka path → FILE ke folder se judta hai.  fs ka path ("package.json") → jahan se `cd` karke chalaya, wahan se (warna ENOENT).
📌 Package ke naam mein `.js` nahi lagta – sirf apni files (./) mein lagta hai.
📌 Playwright mein: import { test, expect } from "@playwright/test" (package), import { faker } from "@faker-js/faker" (package),
                   import path from "node:path" (config mein paths), import { LoginPage } from "../pages/LoginPage" (local).
*/
