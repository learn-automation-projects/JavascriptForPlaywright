// Lesson 1.9 - Step 10: `this` inside an object method
// RULE: Guess (before run) → Actual (after run, copied exactly from screen) → ✅ or ❌ → Why
//
// Method = a function stored inside an object.,
// Inside a method, `this` = the object BEFORE THE DOT when the method is called.

const user = {
  name: "Asha",
  role: "admin",
  greet: function () {                           // method
    return `Hi, I am ${this.name} (${this.role})`;
  },
};

console.log(user.greet());                       // line 1

const viewer = {
  name: "Ravi",
  role: "viewer",
  greet: user.greet,                             // SAME function as user.greet (no () → not called)
};

console.log(viewer.greet());                     // line 2 ⚠️

// (a) Output (2 lines) ⚠️ look at line 2 carefully
//   Guess:
//  Hi, I am Asha (admin)
//  Hi, I am Ravi (viewer)
//   Actual:
//  Hi, I am Asha (admin)
//  Hi, I am Ravi (viewer)
//   ✅ / ❌ : ✅ 

// (b) Line 2 uses the SAME function that was written inside user.
//     Why does it NOT print Asha? (1 line, "who is before the dot?") : user
//   Why:kuki viewer object me user.greet hai na ki function so yaha vofunction call nhi kar raha balki ek 
// trah seyaha vo  function aa gaya hai and this.name and this.role viewer ka pick kar raha hai

// (c) Fill in:  user.greet()   → this = user
//               viewer.greet() → this = viewer


// ===================== ⚠️ TRAP: keep it at the BOTTOM =====================
// (d) Here the method forgot `this.` and wrote just  role .
//     Guess, then uncomment the 2 lines, run, copy error name + message exactly.

const badUser = {
  role: "tester",
  greet: function () {
    return `My role is ${role}`;
  }
};
console.log(badUser.greet());

//   Guess (error name): ReferenceError: role is not defined
//   Actual (copy exactly): ReferenceError: role is not defined
//   ✅ / ❌ : ✅
//   Why: (1 line, think: lookup goes room → outside → global. Is "role" a VARIABLE anywhere?)
// kuki role variable na to function ke ander mila na hi globally bahar mila and role: "tester" ye 
// object ki property hai na ki variable
