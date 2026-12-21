// Department: login test – config se cheezein maango
const { baseURL, timeout } = require("./c1-config.js");

const loginURL = `${baseURL}/login`;
console.log("Open:", loginURL);
console.log("Timeout:", timeout);

// Open: https://staging.myapp.com/login
// Timeout: 30000
/*
🧾 Short summary (Step 2) – CommonJS basics (module.exports / require)
package.json → "type": "commonjs" (default, 1.2 ke npm init wala)

| Kaam                   | LONG                                          | SHORT                                        |
|------------------------|-----------------------------------------------|----------------------------------------------|
| Rakhna (export)        | module.exports = { add: add }                 | module.exports = { add }                     |
| Uthana (poora)         | const math = require("./a2-math-short.js")    | –                                            |
|                        | → math.add(2, 3)                              |                                              |
| Uthana (ek cheez)      | const add = math.add                          | const { add } = require("./a2-math-short.js") |
| Rename                 | const sum = math.add                          | const { add: sum } = require(...)            |
| require kya deta hai   | Counter wala OBJECT (typeof → object)         |                                              |
| Playwright mein        | Purane JS projects: module.exports = defineConfig({...}) (playwright.config.js), |
|                        | const { test } = require("@playwright/test")                                 |

📌 { } "=" ke LEFT mein → destructuring (uthana).
📌 module.exports = { } mein { } RIGHT mein → object banana (rakhna).
*/
