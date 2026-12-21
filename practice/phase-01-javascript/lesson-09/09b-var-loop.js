// Lesson 1.9 - Step 9B: var loop + setTimeout (ONE whiteboard)
// RULE: Guess (before run) → Actual (after run, copied exactly from screen) → ✅ or ❌ → Why

for (var i = 1; i <= 3; i++) {
  setTimeout(function () {
    console.log(`Callback sees i = ${i}`);    // runs LATER
  }, 0);
}

console.log(`Loop finished, i is now ${i}`);   // normal line (runs NOW)

// (a) Trace the loop like Lesson 1.7 (fill the blanks):
//     Round 1: i = 1 → 1 <= 3 true  → callback kept aside → i++ → i = 2
//     Round 2: i = 2 → 2 <= 3 true  → callback kept aside → i++ → i = 3
//     Round 3: i = 3 → 3 <= 3 true  → callback kept aside → i++ → i = 4
//     Check:   i = 4 → 4 <= 3 false    → loop STOPS
//   Trace: 


// (b) Output (4 lines) ⚠️ which line comes first? (Step 9A)
//   Guess:
//  Loop finished, i is now 4
//  Callback sees i = 4
//  Callback sees i = 4
//  Callback sees i = 4
//   Actual:
//  Loop finished, i is now 4
//  Callback sees i = 4
//  Callback sees i = 4
//  Callback sees i = 4
//   ✅ / ❌ : ✅ 

// (c) Why do ALL 3 callbacks show the same number? (1-2 lines, use the "one whiteboard" story)
//   Why: Kamre mein ek whiteboard hai jispe i likha hai. Har round mein waiter ko ek parchi milti hai: “baad mein whiteboard dekh ke number bolna.” Parchi pe number nahi likha, sirf “whiteboard dekhna” likha hai.
