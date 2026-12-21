// ============================================================
// Q4 – module cache + shared object
// Folder: lesson-13\11-knowledgeCheck   Run: node q4-task.js
// ✅ se pehle 2 check: (1) Guess/Expected = Actual?  (2) number maanga to number, value maangi to value?
// ============================================================

import "./q4-test-debug.js";
import "./q4-test-smoke.js";

// ------------------------------------------------------------
// (a) Pehle yeh batao (1): ">> q4-settings.js loaded" KITNI baar print hoga? (number): 1
//     Pehle yeh batao (2): smoke test mein headless ki EXACT value?: false
//     Guess (poora output):
// >> q4-settings.js loaded
// debug test: headless = false
// smoke test: headless = false | expected = true
//     Actual:
// >> q4-settings.js loaded
// debug test: headless = false
// smoke test: headless = false | expected = true
//     ✅ / ❌: ✅
//     Why (1 line): smoke ne settings ko chhua nahi, phir bhi yeh value kyun?: 
// Module cache ki wajah se q4-settings.js sirf 1 baar chali. Dono tests ko same object mila, aur debug ne usi object ko badal diya (settings.headless = false). Isliye smoke ko badli hui value mili.
//
// ------------------------------------------------------------
// (b) Sirf socho: agar q4-task.js mein dono import lines ka ORDER ulta hota (pehle smoke, phir debug),
//     to smoke mein headless ki EXACT value kya hoti? Is tarah ke test ko kya kehte hain?
//     Jawab:true; flaky tests. Iska exact naam order-dependent test hai, aur wajah shared mutable state hai.
//
// ------------------------------------------------------------
// (c) Fix: q4-test-debug.js mein SIRF ✏️ wali 2 lines badlo:
//     ✏️ (1): shared object mat badlo → APNI COPY `const debugSettings` banao (spread) jisme headless: false
//     ✏️ (2): print mein `debugSettings.headless`
//     Purani 2 lines `// before:` ke saath comment karo. Save → run.

//     Expected:
//       >> q4-settings.js loaded
//       debug test: headless = false
//       smoke test: headless = true | expected = true
//     Aapki nayi ✏️ (1) line:
//     Actual (fix ke BAAD, poora output):
// >> q4-settings.js loaded
// debug test: headless = false
// smoke test: headless = true | expected = true
//     ✅ / ❌: ✅ 
// ------------------------------------------------------------
