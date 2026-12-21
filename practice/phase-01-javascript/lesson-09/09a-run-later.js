// Lesson 1.9 - Step 9A: setTimeout = "run this LATER"
// RULE: Guess (before run) → Actual (after run, copied exactly from screen) → ✅ or ❌ → Why
//
// setTimeout(callback, 0)
//   = "Keep this callback aside. Run it LATER, after all the normal lines are finished."

console.log("Line A");

setTimeout(function () {
  console.log("Line B (later)");
}, 0);

console.log("Line C");

// (a) Output (3 lines) ⚠️ in which ORDER?
//   Guess:
//  Line A -> Line C -> Line B (later)
//   Actual:
//Line A
// Line C
// Line B (later)
//   ✅ / ❌ :  ✅ 

// (b) Why did "Line B (later)" print where it printed? (1 line)
//   Why: kuki setTimeout matla normal kaam ke baad chalao
