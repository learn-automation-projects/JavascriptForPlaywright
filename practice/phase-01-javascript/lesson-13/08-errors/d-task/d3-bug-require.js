// ============================================================
// Step 8 TASK – Bug 1   Folder: 08-errors\d-task   Run: node d3-bug-require.js
// Har bug file mein: pehle GUESS (run mat karo) → run → Actual → fix → save → dobara run → Actual (fix ke baad)
// ✅ lagane se pehle 2 check: (1) Guess/Expected = Actual?  (2) sirf wahi line badli jo bola tha?
// Fix rule: purani line delete mat karo – uske aage `// before:` likh ke comment karo.
// ============================================================

console.log("d3 shuru");

// const { baseURL } = require("./d1-config.js"); // ← BUG yahan (line 10)
import { baseURL } from "./d1-config.js"

console.log("(a)", baseURL);

// ------------------------------------------------------------
// (a) Pehle yeh batao (1): "d3 shuru" print hoga ya nahi? (haan / nahi): haan
//     Pehle yeh batao (2): error ka NAAM + MESSAGE kya hoga?: 
//     Guess: ReferenceError: require is not defined in ES module scope, you can use import instead
//     Actual: ReferenceError: require is not defined in ES module scope, you can use import instead
//     ✅ / ❌: ✅ 
//
//     Fix: line 10 ko ESM tareeke se likho (baseURL ko d1-config.js se import).
//          Nayi import line file ke UPAR (comment block ke neeche) likho.
//     Expected (fix ke baad):
//       d3 shuru
//       (a) https://staging.shop.com
//     Actual (fix ke baad):
// d3 shuru
// (a) https://staging.shop.com
//     ✅ / ❌: ✅
// ------------------------------------------------------------
