// ============================================================
// Step 3 TASK – Part 3: test file (tests\ folder ke ANDAR hai)
// Run (root folder 03-cjs-exports-paths se):  node tests/d3-task.js
//
// Har sawaal mein: Guess → run → Actual copy → ✅ / ❌
// ✅ lagane se pehle 2 check: (1) Guess/Expected = Actual?  (2) sawaal ne jo form/naam bola tha, wahi use kiya?
// ============================================================

// ------------------------------------------------------------
// (b) Kaam: d1-env.js ko require + destructuring karke `baseURL` aur `timeout` nikaalo (ek line).
//     Yaad rakho: yeh file tests\ folder mein hai, aur d1-env.js ek folder UPAR (root) mein hai.
//     Phir yeh line chalao: console.log("(b)", baseURL, timeout);
//     Expected output: (b) https://staging.shop.com 30000
//
//     Pehle yeh batao: path `./` se shuru hoga ya `../` se? Kyun? (1 line): 
//      ../ kuki same folder me nhi hai balki ek folder upper hai

// YOUR CODE (b):
const {baseURL, timeout} = require('../d1-env');
console.log("(b)", baseURL, timeout);

//     Actual: (b) https://staging.shop.com 30000
//     ✅ / ❌: ✅ 

// ------------------------------------------------------------
// (c) ⚠️ Trap: neeche wali 2 lines uncomment karo aur run karo. (d2-auth-trap.js ko abhi mat badlo.)

const auth = require("../d2-auth-trap.js");
console.log("(c)", auth);

//     Pehle yeh batao: error aayega ya nahi? (haan / nahi): nahi 
//     (c) ki EXACT value kya print hogi?: {}
//     Guess: (c) {}
//     Actual: (c) {}
//     ✅ / ❌:  ✅ 
//     Why (1 line): d2 mein `login` likha hai, phir bhi yeh value kyun aayi?: kuki reassignment ho gai
// and node always module.export se export karta hai data but yaha {} ye export hua

// ------------------------------------------------------------
// (d) Fix: ab d2-auth-trap.js kholo aur SIRF last line badlo taaki `login` sach mein counter pe jaaye.
//     Rule: purani line delete mat karo, uske aage `// before:` likh ke comment kar do.
//     Yahan kuch nahi badalna. Bas dobara run karo.
//     Expected (c) line ab: (c) { login: [Function: login] }
//
//     Aapki nayi line (d2 mein kya likha, yahan copy karo): exports.login = login;
//     Actual (fix ke BAAD wali (c) line, dobara copy karo): (c) { login: [Function: login] }
//     ✅ / ❌:  ✅ 

// ------------------------------------------------------------
// (e) Kaam: utils\c1-format.js se `formatPrice` nikaalo aur yeh line chalao:
//     console.log("(e)", formatPrice(250));
//     Expected output: (e) Rs. 250.00
//
//     Pehle yeh batao: agar yahan `./utils/c1-format.js` likhte, to error ka message aur code kya aata?
    // answer: Error: Cannot find module './utils/c1-format.js' code: 'MODULE_NOT_FOUND'

    
// YOUR CODE (e):
const {formatPrice} = require('../utils/c1-format.js')
console.log("(e)", formatPrice(250));

//     Actual: (e) Rs. 250.00
//     ✅ / ❌:  ✅ 

// ------------------------------------------------------------
// (f) Ab isi file ko tests\ folder ke ANDAR se chalao:
//       cd tests
//       node d3-task.js
//     Pehle yeh batao: output badlega ya same rahega? (badlega / same): same
//     Actual: (poora output copy karo)
// (b) https://staging.shop.com 30000
// (c) { login: [Function: login] }
// (e) Rs. 250.00
//     ✅ / ❌:  ✅ 
//     Why (1 line): path kis cheez se judta hai? require karne wali FILE ke folder se
// ------------------------------------------------------------
