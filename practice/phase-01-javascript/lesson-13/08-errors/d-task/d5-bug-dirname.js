// ============================================================
// Step 8 TASK – Bug 3   Folder: 08-errors\d-task   Run: node d5-bug-dirname.js
// Har bug file mein: pehle GUESS (run mat karo) → run → Actual → fix → save → dobara run → Actual (fix ke baad)
// ✅ lagane se pehle 2 check: (1) Guess/Expected = Actual?  (2) sirf wahi line badli jo bola tha?
// Fix rule: purani line delete mat karo – uske aage `// before:` likh ke comment karo.
// ============================================================

import { readFileSync } from "node:fs";
import path from "node:path";

console.log("d5 shuru");

// before:
// const usersPath = path.join(__dirname, "d2-users.json"); // ← BUG yahan (line 13)
const usersPath = path.join(import.meta.dirname, "d2-users.json");
const users = JSON.parse(readFileSync(usersPath, "utf8"));
console.log("(c)", users[1].role);

// ------------------------------------------------------------
// (c) Pehle yeh batao (1): "d5 shuru" print hoga ya nahi? (haan / nahi):haan
//     Pehle yeh batao (2): error ka NAAM + MESSAGE kya hoga?
//     Guess: ReferenceError: __dirname is not defined in ES module scope
//     Actual:ReferenceError: __dirname is not defined in ES module scope
//     ✅ / ❌:   ✅ 
//
//     Fix: SIRF line 13 badlo (ESM wala tareeka).
//     Expected (fix ke baad):
//       d5 shuru
//       (c) viewer
//     Actual (fix ke baad):
// d5 shuru
// (c) viewer
//     ✅ / ❌:  ✅
//
// (d) Fix ke baad isi file ko EK FOLDER UPAR (08-errors) se chalao:
//       cd ..
//       node d-task/d5-bug-dirname.js
//     Pehle yeh batao: ENOENT aayega ya same output? Kyun? (1 line): nhi kuki file path correct hai
//     Actual:
// d5 shuru
// (c) viewer
//     ✅ / ❌: ✅ 
// ------------------------------------------------------------
