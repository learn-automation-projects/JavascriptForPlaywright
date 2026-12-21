// ============================================================
// Q3 – paths, .js extension, package vs local vs built-in
// File ki jagah: 11-knowledgeCheck\q3\tests\q3-task.js
// Helper:        11-knowledgeCheck\q3\utils\q3-runid.js   (export function formatRunId)
// Run (q3 folder se):  cd q3   →   node tests/q3-task.js
// ✅ se pehle 2 check: (1) Guess = Actual?  (2) sawaal ne jo maanga (chalega? / error CODE), wahi diya?
// ============================================================

// Neeche 5 import lines hain – abhi SAB comment hain.
import { formatRunId } from "../utils/q3-runid.js";
import path from "node:path";

// L1: import { formatRunId } from "../utils/q3-runid.js";
// L2: import { formatRunId } from "./utils/q3-runid.js";
// L3: import { formatRunId } from "../utils/q3-runid";
// L4: import { faker } from "@faker-js/faker";
// L5: import path from "node:path";

// ------------------------------------------------------------
// (a) Pehle yeh batao (run se PEHLE): har line ke aage likho → "chalega" YA error ka CODE + chhota kaaran
//     (codes: ERR_MODULE_NOT_FOUND "Cannot find module" / ERR_MODULE_NOT_FOUND "Cannot find package")
//     Guess:
//       L1 → chalega ✅ — Relative path correct hai, .js extension bhi hai.
//       L2 → ERR_MODULE_NOT_FOUND — "Cannot find module" — ./ current folder mein search karega, jabki correct path ../ hai.
//       L3 → ERR_MODULE_NOT_FOUND — "Cannot find module" — ESM mein relative import ke liye .js extension required hai.
//       L4 → Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@faker-js/faker'
//       L5 → node:path Node.js ka built-in module hai.

//     Ab check karo: EK-EK line uncomment karo (sirf `// L1: ` hata ke), run karo, Actual likho, phir wapas comment karo.
//     (Jo line CHALTI hai uspe kuch print nahi hoga – bas koi error nahi aayega. Wahi "chalega" hai.)
//     Actual:
//       L1 → No Error
//       L2 → Error [ERR_MODULE_NOT_FOUND]: Cannot find module 'D:\Playwright\practice\phase-01-javascript\lesson-13\11-knowledgeCheck\q3\tests\utils\q3-runid.js' 
//       L3 → Error [ERR_MODULE_NOT_FOUND]: Cannot find module 'D:\Playwright\practice\phase-01-javascript\lesson-13\11-knowledgeCheck\q3\utils\q3-runid' 
//       L4 → Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@faker-js/faker'
//       L5 → No Error
//     ✅ / ❌:  ✅ 
//
// ------------------------------------------------------------
// (b) Kaam: sirf CHALNE wali lines ko uncomment rakho (baaki comment hi rehne do),
//     aur neeche wali console line uncomment karo.
//     Expected: (b) RUN-007 q3-task.js

console.log("(b)", formatRunId(7), path.basename(import.meta.filename));

//     Actual: (b) RUN-007 q3-task.js
//     ✅ / ❌:✅ 
//
// ------------------------------------------------------------
// (c) Ab isi file ko 11-knowledgeCheck folder se chalao:   cd ..   →   node q3/tests/q3-task.js
//     Pehle yeh batao: same output ya error? Kyun? (1 line): same output 
// // kuki import path file ke hisaab se resolve hota hai, cwd ke hisaab se nahi.
//     Actual: (b) RUN-007 q3-task.js
//     ✅ / ❌:   ✅
// ------------------------------------------------------------
