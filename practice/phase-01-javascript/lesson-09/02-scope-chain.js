// Lesson 1.9 - Step 2: scope chain (inner → outer lookup)
// RULE: Guess (before run) → Actual (after run, copied exactly) → ✅ or ❌ → Why

const env = "staging";                    // Level 1: global

function runTest(testName) {              // Level 2: runTest's room
  const browser = "chromium";

  function logStep(step) {                // Level 3: room inside the room
    const time = "10:00";
    console.log(`[${env}] [${browser}] ${testName} -> ${step} at ${time}`);
  }

  logStep("open page"); // [staging] [chromium] Login test -> open page at 10:00
  logStep("click login"); // [staging] [chromium] Login test -> click login at 10:00
}

runTest("Login test");

// (a) Output (2 lines)
//   Guess:
//  [staging] [chromium] Login test -> open page at 10:00
//  [staging] [chromium] Login test -> click login at 10:00
//   Actual:
//  [staging] [chromium] Login test -> open page at 10:00
//  [staging] [chromium] Login test -> click login at 10:00
//   ✅ / ❌ : ✅

// (b) Trace each variable used inside logStep's console.log.
//     Write: where found (Level 1 / 2 / 3) + value. First one is done for you:
//     step     → found in logStep (Level 3, parameter) → "open page" (1st call)
//     time     →
//     browser  →
//     testName →
//     env      →

// step
// → found in logStep (Level 3, parameter)
// → "open page" (1st call)

// time
// → found in logStep (Level 3, local variable)
// → "10:00"

// browser
// → not found in Level 3
// → found in runTest (Level 2, local variable)
// → "chromium"

// testName
// → not found in Level 3
// → found in runTest (Level 2, parameter)
// → "Login test"

// env
// → not found in Level 3
// → not found in Level 2
// → found in Global Scope (Level 1)
// → "staging"


// ===================== ⚠️ TRAP: keep it at the BOTTOM =====================
// (c) Read this function. Guess first, then run the file.
//     Which error? Copy name + message exactly. Why? (1 line, use the "cupboard" story)

function checkCart(items) {
  if (items > 0) {
    const status = "Cart has items";     // block scope (cupboard inside the room)
  }
  console.log(status);
}

checkCart(3);

//   Guess (error name): ReferanceError status is not defined
//   Actual (copy exactly): ReferenceError: status is not defined
//   ✅ / ❌ : ✅
//   Why: status ko if block {} ke andar const se declare kiya hai, isliye woh sirf us cupboard (block scope) ke andar accessible hai. Bahar console.log(status) usse access nahi kar sakta, isliye ReferenceError aata hai.
