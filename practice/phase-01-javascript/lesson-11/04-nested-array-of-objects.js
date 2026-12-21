// Lesson 1.11 - Step 4 TASK: nested objects + array of objects
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 04-nested-array-of-objects.js

// (a) Ek API response (nested)
const response = {
  status: 200,
  body: {
    user: { id: 7, name: "Asha" },
    items: [
      { id: 1, price: 200 },
      { id: 2, price: 450 },
    ],
  },
};

console.log("a1)", response.body.user.name); // Asha
console.log("a2)", response.body.items[1].price); // 450
console.log("a3)", response.body.items.length); // 2
console.log("a4)", response.body.items[0]); // { id: 1, price: 200 }
//     Tip: har line ko left se right padho. Har tukde ke baad socho: "ab haath mein
//     object hai, array hai, ya value?"
//   Guess:
// a1) Asha
// a2) 450
// a3) 2
// a4) { id: 1, price: 200 }
//   Actual:
// a1) Asha
// a2) 450
// a3) 2
// a4) { id: 1, price: 200 }
//   ✅ / ❌ :  ✅


// (b) find vs filter: SAME condition, alag RETURN
const users = [
  { name: "Asha", role: "admin", loginCount: 5 },
  { name: "Ravi", role: "viewer", loginCount: 3 },
  { name: "Neha", role: "editor", loginCount: 1 },
];

const b1 = users.find((u) => u.role === "viewer"); // { name: "Ravi", role: "viewer", loginCount: 3 }
const b2 = users.filter((u) => u.role === "viewer");
console.log("b1)", b1);
console.log("b2)", b2);
//     Pehle yeh batao: b1 mein kya hai? (object / array / value)   → Object
//                      b2 mein kya hai? (object / array / value)   → array of object
//   Guess:
// b1) { name: 'Ravi', role: 'viewer', loginCount: 3 }
// b2) [ { name: 'Ravi', role: 'viewer', loginCount: 3 } ]
//   Actual:
// b1) { name: 'Ravi', role: 'viewer', loginCount: 3 }
// b2) [ { name: 'Ravi', role: 'viewer', loginCount: 3 } ]
//   ✅ / ❌ : ✅ 
//   Why (1 line): dono ne Ravi hi dhoondha, phir print alag kyun? EXACT farq batao.
//   Answer: find me usne viewer role find kiya and object return kar dia, first match and bahar
// but filter all results deta hai jismerole viewer haibut yaha only 1 object hai jisme role viewer hai
// agar or hote to vobhi deta issliye ye array hai


// (c) Kaam: jin users ka loginCount 3 YA USSE ZYADA hai, unke sirf NAAM chahiye.
//     Rule: "3 ya usse zyada" → dhyan se condition likho (Ravi ka loginCount exactly 3 hai).
//     Result const mein store karo:  const frequentNames = ...
//     Neeche wali console.log line already likhi hai, use rehne do.
//     Expected output:  c) [ 'Asha', 'Ravi' ]

// YOUR CODE (1 line):
const frequentNames = users.filter((lc) => lc.loginCount >= 3 ).map((u) => u.name);


console.log("c)", frequentNames);
//   Guess: c) [ 'Asha', 'Ravi' ]
//   Actual: c) [ 'Asha', 'Ravi' ]
//   ✅ / ❌ :  ✅ 


// (d) Kaam: "manager" role wale user ka naam chahiye. Agar aisa user nahi hai,
//     toh "no-user" milna chahiye (crash NAHI hona chahiye).
//     Hint: find no match pe undefined deta hai. undefined ke aage .name → crash.
//           ?. crash rokta hai, aur ?? undefined pe default deta hai.
//     Result const mein store karo:  const managerName = ...

// YOUR CODE (1 line):
const managerName = users.find((u) => u.role === "manager")?.name ?? "no-user";

console.log("d)", managerName);
//   Guess: d) no-user
//   Actual: d) no-user
//   ✅ / ❌ :  ✅ 


// ===================== ⚠️ TRAP: neeche hi rehne do =====================
// (e) Yeh line kya karegi? Value ya error? Error ho toh NAAM + message likho.
console.log("e)", users.find((u) => u.role === "manager").name);
 
//   Guess: TypeError: Cannot read properties of undefined (reading 'name')
//   Actual (error ki pehli line exact copy): TypeError: Cannot read properties of undefined (reading 'name')
//   ✅ / ❌ : ✅
//   Why (1 line): error mein "undefined" kiska hai? (kaunsa tukda undefined tha?)
//   Answer: object me role = manager ka output undefined tha and undefined.name me crash aa gaya 
// kuki undefined ke aage vo name search kar raha tha