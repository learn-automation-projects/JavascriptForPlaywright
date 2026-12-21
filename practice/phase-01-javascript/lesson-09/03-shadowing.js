// Lesson 1.9 - Step 3: shadowing (same name inside and outside)
// RULE: Guess (before run) → Actual (after run, copied exactly) → ✅ or ❌ → Why

// ---------- Part 1: function shadows a global ----------
const role = "admin";                  // outside (global)

function runAsViewer() {
  const role = "viewer";               // NEW variable, same name (inside the room)
  console.log(`Inside: ${role}`);
}

runAsViewer();
console.log(`Outside: ${role}`);

// (a) Output (2 lines)
//   Guess:
//  Inside: viewer
//  Outside: admin
//   Actual:
//  Inside: viewer
//  Outside: admin
//   ✅ / ❌ : ✅ 


// ---------- Part 2: block shadows a variable ----------
let retries = 3;

if (retries > 0) {
  let retries = 0;                     // NEW variable inside the block (cupboard)
  console.log(`Block: ${retries}`);
}

console.log(`After block: ${retries}`);

// (b) Output (2 lines)
//   Guess:
//  Block: 0
//  After block: 3

//   Actual:
//  Block: 0
//  After block: 3

//   ✅ / ❌ : ✅ 


// ---------- Part 3: ⚠️ forgot let/const inside the function ----------
let attempts = 0;

function retryLogin() {
  attempts = 5;                        // no let / const here!
  console.log(`Inside retryLogin: ${attempts}`);
}

retryLogin();
console.log(`Outside: ${attempts}`);

// (c) Output (2 lines)
//   Guess:
//  Inside retryLogin: 5
//  Outside: 5
//   Actual:
//  Inside retryLogin: 5
//  Outside: 5

//   ✅ / ❌ : ✅ 
//
//   Why did the OUTSIDE value change? (1-2 lines, use the lookup idea:attempts not inside retryLogin → look outside → found in Global Scope (attempts = 0) → updated the same global variable to 5.
//   "attempts not inside → look outside → ...")
//   Why:
// attempts not inside retryLogin (no new let or const variable declared) → look outside → found in Global Scope → existing variable ki value 0 se 5 ho gayi.
// Isliye function ke andar aur bahar dono jagah attempts = 5 show hota hai.