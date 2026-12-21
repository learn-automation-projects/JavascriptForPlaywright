// ============================================================
// Step 8 TASK – Bug 2   Folder: 08-errors\d-task   Run: node d4-bug-no-ext.js
// Har bug file mein: pehle GUESS (run mat karo) → run → Actual → fix → save → dobara run → Actual (fix ke baad)
// ✅ lagane se pehle 2 check: (1) Guess/Expected = Actual?  (2) sirf wahi line badli jo bola tha?
// Fix rule: purani line delete mat karo – uske aage `// before:` likh ke comment karo.
// ============================================================

console.log("d4 shuru");
//before
// import { timeout } from "./d1-config"; // ← BUG yahan (line 10)
import { timeout } from "./d1-config.js"; // ← BUG yahan (line 10)

console.log("(b)", timeout);

// ------------------------------------------------------------
// (b) Pehle yeh batao (1): "d4 shuru" print hoga ya nahi? (haan / nahi): nahi
//     Pehle yeh batao (2): error ka CODE kya hoga? Aur Node kya "hint" dega?
//     Guess: Error [ERR_MODULE_NOT_FOUND]: Cannot find module 'D:\Playwright\practice\phase-01-javascript\lesson-13\08-errors\d-task\d1-config' 
// hint: Did you mean to import "./d1-config.js"?
//     Actual: (sirf "Error [...]" wali line + "Did you mean..." wali line copy karo)
//Error [ERR_MODULE_NOT_FOUND]: Cannot find module 'D:\Playwright\practice\phase-01-javascript\lesson-13\08-errors\d-task\d1-config' 
//     ✅ / ❌: ✅ 
//
//     Fix: SIRF line 10 badlo.
//     Expected (fix ke baad):
//       d4 shuru
//       (b) 30000
//     Actual (fix ke baad):
// d4 shuru
// (b) 30000
//     ✅ / ❌:✅
//     Why (1 line): CommonJS mein bina .js chal jaata tha, ESM mein kyun nahi?
//CommonJS ka module loader automatically extension aur file path resolve kar leta hai, 
// jabki ESM browser ke strict module-resolution rules follow karta hai, jisme exact file 
// path dena zaroori hota hai.
