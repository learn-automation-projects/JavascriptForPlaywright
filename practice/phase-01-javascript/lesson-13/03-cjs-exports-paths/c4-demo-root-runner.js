// Root folder ki file → isi folder (./) mein utils/ hai
const { formatPrice } = require("./utils/c1-format.js");

console.log("Root total:", formatPrice(99.5));

/*
🧾 Short summary (Step 3) – exports.x shortcut, exports = {} trap, ./ vs ../

| Baat                         | Code                                   | Result / Matlab                                   |
|------------------------------|----------------------------------------|---------------------------------------------------|
| V1 poora object              | module.exports = { add, appName }      | { add, appName }                                  |
| V2 ek-ek cheez               | module.exports.add = add               | same                                              |
| V3 shortcut                  | exports.add = add                      | same (exports = module.exports ka doosra label)   |
| ⚠️ Trap                       | exports = { add }                      | {} – label naye box pe chala gaya, Node purana    |
|                              |                                        | box (module.exports) bhejta hai                   |
| ./                           | require("./utils/c1-format.js")        | ISI file ke folder se shuru                       |
| ../                          | require("../utils/c1-format.js")       | ek folder UPAR jao, phir aage                     |
| Path kis se judta hai?       | require karne wali FILE ke folder se   | cd kahan kiya, usse nahi                          |
| Galat path                   | require("./utils/...") from tests/     | Error: Cannot find module ... code: MODULE_NOT_FOUND |
| .js extension (CommonJS)     | require("./a1-export-v1-object")       | chalega (CJS khud .js lagata hai) – ESM mein NAHI |
| Playwright mein              | tests/login.spec.ts → import ... from "../pages/LoginPage" (folder upar, phir pages/) |

📌 Rule: ya to module.exports = { ... }  YA  exports.x = ...  – kabhi bhi `exports = ...` nahi.
*/
