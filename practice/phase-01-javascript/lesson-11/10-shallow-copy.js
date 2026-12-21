// Lesson 1.11 - Step 10 TASK: shallow copy (spread / Object.assign)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 10-shallow-copy.js

const baseConfig = { browser: "chromium", headless: true, retries: 1 };

// (a) Copy + override
const ciConfig = { ...baseConfig, retries: 2 };
console.log("a1)", ciConfig); // { browser: 'chromium', headless: true, retries: 2 }
console.log("a2)", baseConfig); // { browser: 'chromium', headless: true, retries: 1 }
console.log("a3)", ciConfig === baseConfig); // false
//   Guess:
// a1) { browser: 'chromium', headless: true, retries: 2 }
// a2) { browser: 'chromium', headless: true, retries: 1 }
// a3) false
//   Actual:
// a1) { browser: 'chromium', headless: true, retries: 2 }
// a2) { browser: 'chromium', headless: true, retries: 1 }
// a3) false
//   ✅ / ❌ :  ✅


// (b) ⚠️ Order
const localConfig = { retries: 5, ...baseConfig };
console.log("b)", localConfig.retries); // { retries: 1, browser: 'chromium', headless: true }
//     Hint: same key 2 baar aaye toh BAAD wali jeet-ti hai. Yahan baad mein kaun hai?
//   Guess: 1
//   Actual: 1 
//   ✅ / ❌ :   ✅
//   Why (1 line): retries 5 kyun nahi aaya? (value ke saath)
//   Answer: kuki pahle retries override hue but baad me base config ki default values override ho gai

//Sawaal: "Shallow copy aur deep copy mein kya farq hai?"
// Jawab (aapke (d) ke Why se hi): Shallow copy (spread / Object.assign) sirf pehli level copy 
// karti hai. Primitive values alag ho jaati hain, par nested objects/arrays ka reference shared 
// rehta hai. Deep copy har level pe naya object banati hai, toh kuch bhi shared nahi rehta. 
// (Deep copy ka tareeka → Step 11.)

// (c) Kaam: data factory
const defaultPayload = { title: "Test post", body: "Hello", userId: 1 };
//     Ek function likho: createPayload(overrides)
//     Rule: defaultPayload ki saari keys + overrides. Override wali value JEETNI chahiye.
//           defaultPayload ko badalna NAHI hai. Spread use karo.
//     Neeche ki lines already likhi hain, unhe rehne do.
//     Expected output:
//       c1) { title: 'Test post', body: 'Hello', userId: 2 }
//       c2) { title: 'New', body: 'Hello', userId: 1, tags: [ 'smoke' ] }
//       c3) { title: 'Test post', body: 'Hello', userId: 1 }

// YOUR CODE (function):
function createPayload(overrides) {
    return { ...defaultPayload, ...overrides };
}

console.log("c1)", createPayload({ userId: 2 }));
console.log("c2)", createPayload({ title: "New", tags: ["smoke"] }));
console.log("c3)", defaultPayload);
//   Guess:
// c1) { title: 'Test post', body: 'Hello', userId: 2 }
// c2) { title: 'New', body: 'Hello', userId: 1, tags: [ 'smoke' ] }
// c3) { title: 'Test post', body: 'Hello', userId: 1 }
//   Actual:
// c1) { title: 'Test post', body: 'Hello', userId: 2 }
// c2) { title: 'New', body: 'Hello', userId: 1, tags: [ 'smoke' ] }
// c3) { title: 'Test post', body: 'Hello', userId: 1 }
//   ✅ / ❌ :✅ 


// (d) ⚠️ Nested trap
const defaultHeaders = { accept: "json", auth: { token: "abc" } };
const myHeaders = { ...defaultHeaders };
myHeaders.accept = "xml";
myHeaders.auth.token = "XYZ";

console.log("d1)", defaultHeaders); // { accept: "json", auth: { token: "XYZ" } };
console.log("d2)", myHeaders.auth === defaultHeaders.auth); // true
//     Pehle yeh batao: spread ne kitne NAYE objects banaye? Bahar wala naya bana? Andar wala auth naya bana?  →
//   Guess:
// d1) { accept: 'json', auth: { token: 'XYZ' } }
// d2) true
//   Actual:
// d1) { accept: 'json', auth: { token: 'XYZ' } }
// d2) true
//   ✅ / ❌ : ✅ 
//   Why (1 line): accept original mein nahi badla, par token badal gaya. EXACT farq kya hai?
//   Answer: shallow copy, accept primitive value hai, isliye original mein change nahi hota;
//  lekin auth nested object ka reference shared hai, isliye token change karne par original 
// bhi change ho jata hai.

// Spread ne 1 naya object banaya: bahar wala (myHeaders). Andar wala auth naya nahi bana, 
// uska sirf address copy hua. Isliye d2 → true.


// ===================== ⚠️ TRAP: neeche hi rehne do (yeh baseConfig badal deta hai) =====================
// (e) Object.assign ko pehla argument {} nahi diya
const result = Object.assign(baseConfig, { headless: false });
console.log("e1)", baseConfig); // { browser: 'chromium', headless: false, retries: 1 }
console.log("e2)", result === baseConfig); // true
//   Guess:
// e1) { browser: 'chromium', headless: false, retries: 1 }
// e2) true
//   Actual:
// e1) { browser: 'chromium', headless: false, retries: 1 }
// e2) true
//   ✅ / ❌ :  ✅
//   Sawaal: baseConfig ko safe rakhte hue yahi kaam karna ho, toh line kaise likhoge? (spread se, 1 line)
//   Answer: const result = { ...baseConfig, headless: false };
// const result = Object.assign({}, baseConfig, { headless: false });
