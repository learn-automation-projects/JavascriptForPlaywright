// Lesson 1.11 - Step 1 TASK: object basics
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 01-object-basics.js

const viewerUser = {
  username: "viewer01",
  role: "viewer",
  loginCount: 4,
  tags: ["smoke", "regression"],
};

// (a) Yeh 3 lines kya print karengi?
console.log("a1)", viewerUser.username); // viewer01
console.log("a2)", viewerUser.loginCount * 2); // 8
console.log("a3)", viewerUser.tags[0]); // smoke
//   Guess:
// a1) viewer01
// a2) 8
// a3) smoke
//   Actual:
// a1) viewer01
// a2) 8
// a3) smoke
//   ✅ / ❌ : ✅


// (b) Yeh line kya print karegi? Error aayega ya koi value?
//     Dhyan do: object mein key "role" hai (sab small letters).
console.log("b)", viewerUser.Role); // undefined
//   Guess: b) undefined
//   Actual: b) undefined
//   ✅ / ❌ : ✅
//   Why (1 line, apne shabdon mein): yeh value kyun aayi?
//   Answer: undefined aayega koi error nhi kuki key nhi hai object me


// (c) Kaam: ek naya object banao, naam "adminUser".
//     Isme 3 keys honi chahiye:
//       email    → "admin@test.com"
//       role     → "admin"
//       isActive → true      (boolean, quotes NAHI)
//     Phir 2 lines likho:
//       1st line: poora adminUser print karo
//       2nd line: sirf adminUser ka role print karo
//     Phir guess likho aur run karo.

// YOUR CODE:
const adminUser = {email : "admin@test.com", role : "admin", isActive : true}
console.log("1st line:", adminUser);
console.log("2nd line:", adminUser.role);

//   Guess: 
// 1st line: { email: 'admin@test.com', role: 'admin', isActive: true }
// 2nd line: admin
//   Actual:
// 1st line: { email: 'admin@test.com', role: 'admin', isActive: true }
// 2nd line: admin
//   ✅ / ❌ : ✅


// (d) Yeh line kya print karegi? viewerUser mein "address" key nahi hai.
//     Hint: ?. dekhta hai ki aage kuch hai ya nahi. Nahi hai toh wahin ruk ke undefined deta hai.
console.log("d)", viewerUser.address?.pincode); //undefined
//   Guess: d) undefined
//   Actual: d) undefined
//   ✅ / ❌ : ✅


// ===================== ⚠️ TRAP: neeche hi rehne do =====================
// (e) Yeh line kya karegi? Value print hogi ya error? Error ho toh uska NAAM aur message likho.
console.log("e)", viewerUser.address.pincode); //TypeError pincode undefined
//   Guess: TypeError: Cannot read properties of undefined (reading 'pincode')
//   Actual (error ki pehli line exact copy): TypeError: Cannot read properties of undefined (reading 'pincode')
//   ✅ / ❌ : ✅
//   Why (1 line): (d) chal gaya, (e) kyun nahi? Dono mein EXACT farq kya hai?
//   Answer: d me ? tha pahle jhankho dekho ki aage kuch hai ya nhi,nhi to crash ki jagha undefined 
// dedo but 2 me ? tha hi nhi to crash ho gaya
