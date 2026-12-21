// ============================================================
// Q1 – CommonJS: exports trap + require + rename
// Folder: lesson-13\11-knowledgeCheck   Run: node q1-task.cjs
// (.cjs = yeh file CommonJS hai, isliye yahan `require` chalega)
//
// Har sawaal: Pehle yeh batao (run se PEHLE) → run → Actual → ✅ / ❌ → Why
// ✅ se pehle 2 check: (1) Guess/Expected = Actual?  (2) sawaal ne jo maanga (value / naam / form), wahi diya?
// ============================================================

const helpers = require("./q1-helpers.cjs");
console.log("(a)", helpers);
console.log("(b)", helpers.version);

// ------------------------------------------------------------
// (a) q1-helpers.cjs padho (line 7 pe dhyaan). `helpers` ki EXACT value kya print hogi?
//     (count nahi – poora object jaisa print hota hai)
//     Pehle yeh batao (Guess):
// (a) { slugify: [Function: slugify], retries: 2 }
// (b) undefined
//     Actual:
// (a) { slugify: [Function: slugify], retries: 2 }
// (b) undefined
//     ✅ / ❌:  ✅ 

//     Why (1 line): `version` kyun nahi aaya aur `retries` kyun aaya?
// exports = { version: "2.0" } se exports ka local reference change hua hai, lekin module.exports 
// change nahi hua. Isliye version original exported object mein add nahi hua.

// ------------------------------------------------------------
// (b) `helpers.version` ki EXACT value? Error aayega ya value?
//     Pehle yeh batao (Guess): undefined
//     Actual: undefined
//     ✅ / ❌:  ✅ 
//
// ------------------------------------------------------------
// (c) Kaam: EK line mein require + destructuring + RENAME: `slugify` ko `toSlug` naam se lo.
//     Phir neeche wali console line uncomment karo.
//     Expected: (c) login-page-test

// YOUR CODE (c):
const {slugify: toSlug} = require("./q1-helpers.cjs");
console.log("(c)", toSlug("Login Page Test"));

//     Actual: (c) login-page-test
//     ✅ / ❌: ✅ 
// ------------------------------------------------------------
