// ⚠️ ESM mein `.js` extension ke bina
import { config } from "./c1-config";

console.log("Open:", config.baseURL);

/*
🧾 Short summary (Step 4) – ES Modules: named export / import
package.json → "type": "module"  (ab is folder ki .js files import/export wali hain)

| Kaam                    | CommonJS (Step 2–3)                      | ES Modules (Step 4)                                   |
|-------------------------|------------------------------------------|-------------------------------------------------------|
| Rakhna – LONG (list)    | module.exports = { add, PI_ROUNDED }     | export { add, PI_ROUNDED };   (file ke neeche)        |
| Rakhna – SHORT (inline) | exports.add = add                        | export function add() {} / export const PI = 3.14     |
| Uthana – poora object   | const math = require("./math.js")        | import * as math from "./math.js"                     |
| Uthana – naam se        | const { add } = require("./math.js")     | import { add } from "./math.js"                       |
| Rename                  | const { add: sum } = require(...)  (:)   | import { add as sum } from "..."  (as)                |
| .js extension           | optional                                 | ZAROORI – warna ERR_MODULE_NOT_FOUND                  |
| Kahan likhte hain       | kahin bhi                                | import hamesha file ke UPAR                           |
| Playwright mein         | import { test, expect } from "@playwright/test";                                 |
|                         | export const config = {...}  /  import { config } from "../config.js"           |

📌 import { add } destructuring JAISA dikhta hai, par destructuring NAHI hai: rename `as` se hota hai (colon se nahi).
📌 import * as math → [Module: null prototype] { ... } – ek special object, keys A→Z order mein dikhti hain.
*/
