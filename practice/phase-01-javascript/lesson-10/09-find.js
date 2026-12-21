// Lesson 1.10 - Step 9: find / findIndex (PEHLA match)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

const users = [
  { name: "Ravi",  role: "viewer" },
  { name: "Asha",  role: "admin" },
  { name: "Neha",  role: "editor" },
  { name: "Karan", role: "admin" },
];

// ---------- (a) find ka basic ----------
const admin = users.find((u) => u.role === "admin");
console.log(admin); // admin = { name: 'Asha', role: 'admin' }
console.log(admin.name); // Asha

// (a) Dono lines ka output kya aayega? Dhyan do: list mein 2 admin hain (Asha, Karan).
//     Dono aayenge? Array aayegi ya ek object?
//   Guess:
// { name: 'Asha', role: 'admin' }
// Asha
//   Actual:
// { name: 'Asha', role: 'admin' }
// Asha
//   ✅ / ❌ : ✅


// ---------- (b) Kaam: khud likho ----------
// users.find(...) se woh user dhoondho jiska role "editor" hai. Result const editor mein rakho.
// Neeche ki line mat badlo, apni const editor wali line uske UPAR likho.

// YOUR CODE (const editor = ...):
const editor = users.find((u) => u.role === "editor");

console.log("Editor is:", editor.name); //Editor is: Neha

//   Guess: Editor is: Neha
//   Actual: Editor is: Neha
//   ✅ / ❌ : ✅


// ---------- (c) findIndex: pehla match KIS INDEX pe? ----------
console.log(users.findIndex((u) => u.role === "editor")); // 2
console.log(users.findIndex((u) => u.role === "guest")); // -1

// (c) Dono lines ka output kya aayega? ("guest" role kisi ka nahi hai)
//     Hint: Step 4 mein indexOf ne "nahi mila" pe -1 diya tha.
//   Guess:
// 2
// -1
//   Actual:
// 2
// -1
//   ✅ / ❌ : ✅


// ===================== ⚠️ TRAP: neeche hi rehne do (crash hoga) =====================
// (d) "guest" role kisi ka nahi hai. find ko kuch nahi mila.
const guest = users.find((u) => u.role === "guest");
console.log(guest); //undefined
// console.log(guest.name); // TypeError
console.log(guest?.name);

//   Guess (pehli line kya print karegi? phir dusri line pe error aayega? naam + message):
// undefined -> TypeError: Cannot read properties of undefined (reading 'name')
//   Actual (exact copy): undefined -> TypeError: Cannot read properties of undefined (reading 'name')
//   ✅ / ❌ : ✅

//   Why (1 line, is code ki values ke saath):
//   Answer: kuki no user has role "guest" and find() returns undefined.
//   guest.name me TypeError aa raha hai kuki guest is undefined.
//
//   Fix: sirf AAKHRI line (console.log(guest.name)) edit karo. 1.5 ka ?. (optional chaining)
//        use karo, taaki crash na ho. Purani line chaho toh // before: comment mein rakh lo.
//   Fix ke baad Actual (output ki lines copy karo): undefined
