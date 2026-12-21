// ============================================================
// Step 7 TASK – module cache + shared object
// Folder: lesson-13\07-module-cache   Run: node e4-task.js
// Files: e1 (data) → e2 (admin test, BUG) → e3 (profile test)
//
// Har sawaal mein: Guess → run → Actual copy → ✅ / ❌
// ✅ lagane se pehle 2 check: (1) Guess/Expected = Actual?  (2) sawaal ne jo poocha tha, wahi jawab diya?
// ============================================================

// Order: pehle admin test, phir profile test
import "./e2-admin-test.js";
import "./e3-profile-test.js";

// ------------------------------------------------------------
// (a) Pehle yeh batao (1): ">> e1-test-data.js chali" kitni BAAR print hoga? (number): 1
//     Pehle yeh batao (2): profile test mein role ki EXACT value kya hogi?: admin
//     Guess (poora output, har line exact):
// >> e1-test-data.js chali
// admin test  : role = admin
// profile test: role = admin | expected = viewer
//     Actual:
// >> e1-test-data.js chali
// admin test  : role = admin
// profile test: role = admin | expected = viewer
//     ✅ / ❌: ✅
//     Why (1 line): profile test ne role badla nahi, phir bhi yeh value kyun aayi?
//      isi hi cache kahte hai, ye cache ki wajha se hua. e2 me mutation se role update kar dia and
// cache ki wajha se e3 me import bina run kiye hi updated value e3 profile test me show kardi
// ------------------------------------------------------------
// (b) Ab e5-task-reverse.js kholo (order ulta hai: pehle profile, phir admin). Wahan kuch mat badlo.
//     Run: node e5-task-reverse.js
//     Pehle yeh batao: profile test mein role ki EXACT value kya hogi? : viewer
//     Guess (poora output):
// >> e1-test-data.js chali
// profile test: role = viewer | expected = viewer
// admin test  : role = admin
//     Actual:
// >> e1-test-data.js chali
// profile test: role = viewer | expected = viewer
// admin test  : role = admin
//     ✅ / ❌:   ✅ 
//     Why (1 line): sirf order badla, result kyun badla? Is tarah ke test ko kya kehte hain?
//      resullt iss liye badla kuki mutation ab baad me hui hai matlab 2nd file me hui hai 
//      and iss tarah ke test ko flaky test bolte hai
// ------------------------------------------------------------
// (c) Fix: e2-admin-test.js mein SIRF ✏️ wali 2 lines badlo:
//     ✏️ (1): shared object badalne ki jagah APNI COPY banao → `const adminUser` mein,
//             viewerUser ki saari cheezein + role "admin" (spread se – 1.12)
//     ✏️ (2): print mein `viewerUser.role` ki jagah `adminUser.role`
//     Rule: purani 2 lines delete mat karo, unke aage `// before:` likh ke comment karo.
//     Phir `node e4-task.js` dobara chalao (save karna mat bhoolna).
//     Expected output:
//       >> e1-test-data.js chali
//       admin test  : role = admin
//       profile test: role = viewer | expected = viewer
//
//     Aapki nayi ✏️ (1) line (yahan copy karo):
// const adminUser = {...viewerUser, role: "admin"}
// console.log("admin test  : role =", adminUser.role);
//     Actual (fix ke BAAD, poora output dobara copy karo):
// >> e1-test-data.js chali
// admin test  : role = admin
// profile test: role = viewer | expected = viewer
//     ✅ / ❌:✅ 
// ------------------------------------------------------------
// (d) Sirf socho: fix se PEHLE (a) mein jab role badla tha, tab kya e1-test-data.js FILE (disk pe) mein
//     role = "admin" ho gaya tha? (haan / nahi) + 1 line Why 
//     Jawab: Nahi. viewerUser.role = "admin" ne sirf memory (cache) wala object badla, file nahi.
// ------------------------------------------------------------
