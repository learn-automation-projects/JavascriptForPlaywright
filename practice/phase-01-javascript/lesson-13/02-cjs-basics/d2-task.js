// ============================================================
// Step 2 TASK – Part 2: login test department (REQUIRE karke uthana)
// Folder: lesson-13\02-cjs-basics   Run: node d2-task.js
// Pehle d1-test-data.js ka (a) poora karo, phir yahan aao.
//
// Har sawaal mein: Guess → run → Actual copy → ✅ / ❌
// ✅ lagane se pehle 2 check: (1) Guess/Expected = Actual?  (2) sawaal ne jo naam/form bola tha, wahi use kiya?
// ============================================================

// ------------------------------------------------------------
// (b) V1 – poora object lo.
//     Kaam: d1-test-data.js ko require karke `const data` mein rakho.
//     Phir yeh line chalao: console.log("(b)", data.adminUser.email);
//     Expected output: (b) admin@test.com

// YOUR CODE (b):
const data = require('./d1-test-data');
console.log("(b)", data.adminUser.email);

//     Actual: (b) admin@test.com
//     ✅ / ❌: ✅ 

// ------------------------------------------------------------
// (c) V3 – destructuring.
//     Kaam: EK hi line mein require + destructuring karke `viewerUser` aur `buildEmail` nikaalo.
//     Phir yeh line chalao: console.log("(c)", viewerUser.role, buildEmail("qa"));
//     Expected output: (c) viewer qa@test.com

// YOUR CODE (c):
const {viewerUser, buildEmail } = require('./d1-test-data');
console.log("(c)", viewerUser.role, buildEmail("qa"));
//     Actual: (c) viewer qa@test.com
//     ✅ / ❌: ✅ 

// ------------------------------------------------------------
// (d) V4 – rename.
//     Kaam: require + destructuring se `buildEmail` ko `makeEmail` naam se nikaalo.
//     Phir yeh line chalao: console.log("(d)", makeEmail("dev"));
//     Expected output: (d) dev@test.com
//
//     Pehle yeh batao: (c) mein `buildEmail` pehle hi ban chuka hai.
//     Agar yahan rename ki jagah dobara `const { buildEmail } = require(...)` likhte,
//     to kaunsa error aata? (error ka NAAM + MESSAGE): 
//      SyntaxError: Identifier 'buildEmail' has already been declared

// YOUR CODE (d):
const {buildEmail: makeEmail } = require('./d1-test-data.js');
console.log("(d)", makeEmail("dev"));

//     Actual: (d) dev@test.com
//     ✅ / ❌:   ✅

// ------------------------------------------------------------
// (e) ⚠️ Trap – jo cheez export hi nahi hui.
//     Neeche wali 2 lines ko uncomment karo (aage ke `//` hatao) aur run karo.
//     d1-test-data.js ne `guestUser` naam ki koi cheez export NAHI ki hai.

const { guestUser } = require("./d1-test-data.js");
console.log("(e)", guestUser);

//     Pehle yeh batao: error aayega ya nahi? (haan / nahi): nahi
//     Agar error nahi, to (e) ki EXACT value kya print hogi?: undefined
//     Guess: (e) undefined
//     Actual: (e) undefined
//     ✅ / ❌: ✅ 
//     Why (1 line, 1.12 ki destructuring se jodo): 
// const data = {key1: value1, key2: value2}
// const {key1, key2, key3} = data
// yaha right me original object hai and yaha hmm destruct kar rahe hai jese yaha key3 original object 
// me nhi hai to undefined deta hai crash nhi karta. same yahi yaaha use ho raha hai
// ------------------------------------------------------------
