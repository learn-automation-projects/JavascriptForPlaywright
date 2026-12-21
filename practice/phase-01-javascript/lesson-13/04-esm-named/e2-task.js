// ============================================================
// Step 4 TASK – Part 2: test file (ESM import)
// Folder: lesson-13\04-esm-named   Run: node e2-task.js
// Pehle e1-users.js ka (a) karo.
//
// Rule: har import mein path `.js` ke SAATH likhna hai.
// Rule: saari import lines file ke UPAR wali jagah (IMPORTS) mein likho, console.log neeche apni jagah.
//
// Har sawaal mein: Guess → run → Actual copy → ✅ / ❌
// ✅ lagane se pehle 2 check: (1) Expected/Guess = Actual?  (2) sawaal ne jo form/naam bola tha, wahi use kiya?
// ============================================================

// ----------------- IMPORTS (b), (c), (d) yahan likho -----------------
// (b): 
import {adminUser, buildEmail} from './e1-users.js';
// (c):
import {viewerUser as viewer} from './e1-users.js';
// (d):
import * as users from './e1-users.js';
// ------------------------------------------------------------
// (b) Kaam: `adminUser` aur `buildEmail` ko NAAM se import karo (ek line).
//     Phir neeche wali line uncomment karo.
//     Expected output: (b) admin@test.com qa@test.com

console.log("(b)", adminUser.email, buildEmail("qa"));

//     Actual: (b) admin@test.com qa@test.com
//     ✅ / ❌:    ✅

// ------------------------------------------------------------
// (c) Kaam: `viewerUser` ko `viewer` naam se import karo (rename).
//     Phir neeche wali line uncomment karo.
//     Expected output: (c) viewer
//
//     Pehle yeh batao: CommonJS mein rename ke liye kaunsa nishaan tha, aur ESM mein kya hai?
//      CommonJS me : and ESM me as
console.log("(c)", viewer.role);

//     Actual: (c) viewer
//     ✅ / ❌:✅ 

// ------------------------------------------------------------
// (d) Kaam: e1-users.js ki SAARI cheezein `users` naam ke ek object mein import karo.
//     Phir neeche wali line uncomment karo.
//     Expected output: (d) viewer@test.com

console.log("(d)", users.viewerUser.email);

//     Actual: (d) viewer@test.com
//     ✅ / ❌: ✅ 

// ------------------------------------------------------------
// (e) ⚠️ Trap: e3-trap.js kholo, sawaal wahan hai.
// ------------------------------------------------------------
