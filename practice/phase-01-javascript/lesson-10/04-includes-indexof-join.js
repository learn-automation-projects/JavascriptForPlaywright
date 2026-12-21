// Lesson 1.10 - Step 4: includes, indexOf, join
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

const roles = ["admin", "editor", "viewer"];
const okCodes = [200, 201];

// ---------- (a) includes: value hai ya nahi? ----------
console.log(roles.includes("editor")); // true
console.log(roles.includes("Editor")); // false
console.log(okCodes.includes("200")); // false

// (a) Teeno lines ka output kya aayega?
//     Dhyan do: 2nd line mein capital "E" hai. 3rd line mein "200" quotes mein (string) hai,
//     par okCodes mein 200 number hai.
//   Guess:
// true
// false
// false
//   Actual:
// true
// false
// false
//   ✅ / ❌ :  ✅ 
//   Why (1 line): 3rd line ka answer aisa kyun aaya?
//   Answer:3rd line mein "200" quotes mein (string) hai, par okCodes mein 200 number hai. and includes === strictly checkkarta hai


// ---------- (b) indexOf: value kis index pe hai? ----------
console.log(roles.indexOf("viewer")); // 2
console.log(roles.indexOf("guest")); // -1

// (b) Dono lines ka output kya aayega? ("guest" array mein hai hi nahi)
//   Guess: 2 -> -1
//   Actual:
// 2
// -1
//   ✅ / ❌ : ✅ 


// ---------- (c) join: array ko ek text banao ----------
console.log(roles.join()); //admin,editor,viewer default "," lagata hai
console.log(roles.join(" | ")); // admin | editor | viewer
console.log(typeof roles.join(" | ")); // string

// (c) Teeno lines ka output kya aayega?
//     Dhyan do: 1st line mein join() ke andar kuch nahi diya. Commas ke baad space aayega ya nahi?
//   Guess: admineditorviewer -> admin | editor | viewer -> string
//   Actual:
// admin,editor,viewer
// admin | editor | viewer
// string
//   ✅ / ❌ : ❌


// ===================== ⚠️ TRAP: neeche hi rehne do =====================
// (d) Yeh code check kar raha hai ki "admin" role list mein hai ya nahi.
//     "admin" toh array mein hai. Kya yeh "admin mila" print karega?
if (roles.indexOf("admin") !== -1) { //0
  console.log("admin mila");
} else {
  console.log("admin nahi mila");
}

if (roles.includes("admin")) { //0
  console.log("admin mila");
} else {
  console.log("admin nahi mila");
}

//   Guess: admin nahi mila
//   Actual: admin nahi mila
//   ✅ / ❌ : ✅ 
//   Why (1 line): roles.indexOf("admin") ki value kya hai, aur if us value ko kya samajhta hai?
//   Answer: 0 aai value and 0 ek falsy value hai iss liye else chala
//
//   Fix: sirf if wali LINE badlo (array/data mat badlo), taaki "admin mila" print ho.
//        Upar wali if line ko hi edit karo. Purani line chaho toh // before: comment mein rakh lo.
//   Fix ke baad Actual: admin mila
