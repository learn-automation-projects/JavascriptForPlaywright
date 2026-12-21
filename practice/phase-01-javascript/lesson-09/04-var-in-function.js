// Lesson 1.9 - Step 4: var inside a function (function scope, not block scope)
// RULE: Guess (before run) → Actual (after run, copied exactly) → ✅ or ❌ → Why

function checkLogin(isValid) {
  if (isValid) {
    var msgVar = "Welcome";            // var → ignores the cupboard, stops at the room wall
  }
  console.log(`var: ${msgVar}`);
}

checkLogin(true);
checkLogin(false);                     // ⚠️ the if block does NOT run here

// (a) Output (2 lines) ⚠️ look at the 2nd call carefully
//   Guess:
//  var: Welcome
//  var: undefined

//   Actual:
//  var: Welcome
//  var: undefined

//   ✅ / ❌ : ✅ 
//
//   Why is the 2nd line NOT a ReferenceError? (1 line, think: var + hoisting from 1.3)
//   Why: kuki var function scoped hai and pura function usse dekh sakta hai and default value var ki undefined hoti hai


// ===================== ⚠️ TRAP: keep it at the BOTTOM =====================
// (b) var crossed the cupboard door. Can it also cross the room WALL (function)?
//     Uncomment the line below, run, copy error name + message exactly.

console.log(msgVar);

//   Guess (error name): ReferenceError: msgVar is not defined
//   Actual (copy exactly): ReferenceError: msgVar is not defined
//   ✅ / ❌ :  ✅ 
//   Why: kuki function scopped hai and bahar usko access nhi kar sakte
