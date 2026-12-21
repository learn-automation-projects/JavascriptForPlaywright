// ============================================================
// Q2 – ESM: default + named + rename (as)
// Folder: lesson-13\11-knowledgeCheck   Run: node q2-task.js
// ✅ se pehle 2 check: (1) Expected = Actual?  (2) EK hi import line? naam bilkul spec jaise?
// ============================================================

// ------------------------------------------------------------
// (a) Kaam: q2-reporter.js se EK hi import line mein:
//       - default export → `makeReport` naam se
//       - `PASS` → same naam se
//       - `FAIL` → `FAILED` naam se (rename)
//     Phir neeche ki 2 console lines uncomment karo.
//     Expected:
//       (a) [PASS] login test
//       (a) [FAIL] cart test

// YOUR CODE (a) – ek line:
import makeReport, {PASS, FAIL as FAILED} from './q2-reporter.js';

console.log("(a)", makeReport("login test", PASS));
console.log("(a)", makeReport("cart test", FAILED));

//     Actual:
// (a) [PASS] login test
// (a) [FAIL] cart test
//     ✅ / ❌: ✅ 
//
// ------------------------------------------------------------
// (b) ⚠️ q2-trap-b.js chalao (wahan kuch mat badlo):  node q2-trap-b.js
//     Pehle yeh batao: error aayega ya value? Agar error, to POORA message: error
//     Guess: SyntaxError: The requested module './q2-reporter.js' does not provide an export named 'report'
//     Actual: SyntaxError: The requested module './q2-reporter.js' does not provide an export named 'report'
//     ✅ / ❌: ✅ 
//     Why (1 line):
// report sirf default function ka andar ka naam hai. File ke named exports sirf PASS aur FAIL hain. { report } named export maangta hai, aur report naam ka koi named export hai nahi.
//
// ------------------------------------------------------------
// (c) ⚠️ q2-trap-c.js chalao (wahan kuch mat badlo):  node q2-trap-c.js
//     Pehle yeh batao: (c) line mein typeof ki EXACT value, aur (c2) line ki EXACT value?
//     Guess:
// (c) function
// (c2) [OK] smoke test
//     Actual:
// (c) function
// (c2) [OK] smoke test
//     ✅ / ❌:  ✅ 
//     Why (1 line): developer ko "PASS" chahiye tha – kya mila aur kyun?
// Bina { } ka import hamesha default export laata hai, naam chahe kuch bhi rakho. Developer ko string "PASS" chahiye thi, par mila report function. PASS yahan sirf ek local label hai.
// ------------------------------------------------------------
