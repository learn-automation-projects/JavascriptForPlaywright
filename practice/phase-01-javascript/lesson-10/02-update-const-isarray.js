// Lesson 1.10 - Step 2: update by index, const array, Array.isArray
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

const roles = ["admin", "editor", "viewer"];

roles[1] = "tester";          // coach no. 1 ka passenger badla
console.log(roles);

// (a) Output kya aayega? Aur kya const hone ke baawajood yeh line chali?
//   Guess: [ 'admin', 'tester', 'viewer' ]
//   Actual: [ 'admin', 'tester', 'viewer' ]
//   ✅ / ❌ : ✅ 
//   Why (1 line, apne shabdon mein): const array ke andar ki value kaise badal gayi?
//   Answer: coach no. 1 ka passenger badla = laga kar, isme editor ko utar dia and tester ko bitha dia


console.log(typeof roles); //object
console.log(Array.isArray(roles)); //true
console.log(Array.isArray("admin")); //false

// (b) Upar ki 3 lines ka output kya aayega? (1.4 ka typeof trap yaad karo)
//   Guess: object -> true -> false
//   Actual:
// object
// true
// false
//   ✅ / ❌ :  ✅ 
//   Sawaal: kisi value ko "array hai ya nahi" check karna ho, toh typeof use karoge
//   ya Array.isArray? Kyun? (1 line)
//   Answer: Array.isArray use karenge kuki ye btata hai ki value array hai ya object


// ===================== ⚠️ TRAP: neeche hi rehne do =====================
// (c) Yeh line chalegi? Error aayega toh error ka NAAM + message exact copy karna.
roles = ["guest"];
console.log("After reassign:", roles);
//   Guess: TypeError
//   Actual: TypeError: Assignment to constant variable.
//   ✅ / ❌ : ✅ 
//   Why (1 line): (a) mein value badal gayi thi, yahan error kyun? Dono mein farak kya hai?
//   Answer: line 1 me mutation huithi and yaha hmmreassignment kar rahe the, const reassignment nhi karta
// allow but mutation karne deta hai kuki arrays ki values pr  const apply nhi hota
