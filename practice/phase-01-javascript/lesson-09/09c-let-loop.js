// Lesson 1.9 - Step 9C: let loop + setTimeout (each round gets its OWN sticky note)
// RULE: Guess (before run) → Actual (after run, copied exactly from screen) → ✅ or ❌ → Why

for (let j = 1; j <= 3; j++) {
  setTimeout(function () {
    console.log(`Callback sees j = ${j}`);    // runs LATER
  }, 0);
}

console.log("Loop finished");                // normal line (runs NOW)

// (a) Output (4 lines) ⚠️ which line comes first? (Step 9A)
//   Guess:
// Loop finished
// Callback sees j = 1
// Callback sees j = 2
// Callback sees j = 3
//   Actual:
// Loop finished
// Callback sees j = 1
// Callback sees j = 2
// Callback sees j = 3
//   ✅ / ❌ :✅ 

// (b) In 9B (var) all callbacks saw 4. Why do these callbacks see 1, 2, 3?
//     (1-2 lines: how many j's exist with let? which j does each callback keep?)
//   Why: var function scoped hai and usme 1 same rahhta hai for all callbacks so last me jab loop break 
// hota hai to uss time i = 4 hota hai to all callbacks me 4 print hota hai jabki let block scoped hai 
// to har execution me j ki seprate value callback me save ho jati hai and last me jab callback execute 
// hota hai to value different aati hai


// ===================== ⚠️ TRAP: keep it at the BOTTOM =====================
// (c) In 9B, var i was visible after the loop (i = 4). What about let j?
//     Uncomment the line below, run, copy error name + message exactly.

console.log(j); 

//   Guess (error name): ReferenceError: j is not defined
//   Actual (copy exactly): ReferenceError: j is not defined
//   ✅ / ❌ :✅ 
//   Why: (1 line, Step 1 "cupboard"): kuki let blocked scopped hai and hmm j koblock ke bahar print karwa rahe hai
