// Lesson 1.11 - Step 3 TASK: add / update / delete + key check
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 03-add-update-delete.js

// (a) API payload ko step by step badlo
const payload = { name: "QA Bot", job: "tester" };

payload.id = 101;          // line A
payload.job = "lead";      // line B
delete payload.name;       // line C

console.log("a)", payload);
//     Socho: line A add hai ya update? line B add hai ya update?
//     Hint: add wali key END mein judti hai. update wali key apni JAGAH pe rehti hai.
//   Guess: a) { job: 'lead', id: 101 }
//   Actual: a) { job: 'lead', id: 101 }
//   ✅ / ❌ :  ✅
//   Why (1 line): print mein "job" pehle aur "id" baad mein kyun aaya?
//   Answer: kuki job update hui hai and vo 2nd index me thi and id new add hui hai to last me aati hai


// (b) Key hai ya nahi?
const resp = { id: 7, token: undefined };

console.log("b1)", resp.token); // undefined
console.log("b2)", resp.secret); // undefined
console.log("b3)", Object.hasOwn(resp, "token")); // true
console.log("b4)", Object.hasOwn(resp, "secret")); // false
console.log("b5)", "toString" in resp); // true
//     Har line kya RETURN karti hai? (value / true / false / undefined)
//   Guess:
// b1) undefined
// b2) undefined
// b3) true
// b4) false
// b5) true
//   Actual:
// b1) undefined
// b2) undefined
// b3) true
// b4) false
// b5) true
//   ✅ / ❌ : ✅ 
//   Why (1 line): b1 aur b2 dono same print hue, par b3 aur b4 alag. EXACT farq kya hai?
//   Answer: b1 aur b2 object me values get kar raha hai and token ki value undefined hai
// and secret key hai hi nhi to undefined aaya but b3 aur b4 check karta hai ki object me
// property hai ya nhi and true/false return karta hai. token key hai true but secret key nhi hai 
// to false


// (c) Kaam: security check. API response mein "password" key AANI HI NAHI chahiye
//     (value kuch bhi ho, undefined bhi ho, key ka hona hi leak hai).
const bodyA = { id: 1, password: "Secret@1" };
const bodyB = { id: 2, password: undefined };   // ⚠️ key hai, value undefined
const bodyC = { id: 3 };                         // key hai hi nahi

//     Rule: har body ke liye true/false nikalo: "password key hai?"
//     Teeno ke liye SAME tareeka use karo (Object.hasOwn), result const mein store karo:
//       const leakA = ...
//       const leakB = ...
//       const leakC = ...
//     Neeche wali console.log line already likhi hai, use rehne do.

// YOUR CODE (3 lines):
const leakA = Object.hasOwn(bodyA, "password")
const leakB = Object.hasOwn(bodyB, "password")
const leakC = Object.hasOwn(bodyC, "password")


    console.log("c) leak?", leakA, leakB, leakC);
//   Guess:c) leak? true true false
//   Actual: c) leak? true true false
//   ✅ / ❌ :  ✅ 
//   Sawaal: agar hasOwn ki jagah "bodyB.password !== undefined" likhte, toh leakB kya aata?
//           Aur kya woh security check SAHI hota? (1 line)
//   Answer: false but sahi nhi hota kuki yaha values pr true and false nhi dekh rahe property check kar
// rahe hai object me hai ya nhi


// ===================== ⚠️ TRAP: neeche hi rehne do =====================
// (d) Upar payload ke andar humne add/update/delete kiya, sab chal gaya.
//     Ab yeh line kya karegi? Chalegi ya error? Error ho toh NAAM + message likho.
payload = { name: "New Bot" };
//   Guess: Error, TypeError: Assignment to constant variable.
//   Actual (error ki pehli line exact copy): TypeError: Assignment to constant variable.
//   ✅ / ❌ : ✅ 
//   Why (1 line): andar badalna chal gaya, par yeh line kyun nahi? EXACT farq kya hai?
//   Answer:kuki const payload already declared hai and hmm yaha again assign kar rahe hai object

