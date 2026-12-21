// Lesson 1.8 - Step 10: functions calling functions + passing a function to a function

// ---------- Part 1: a helper inside another helper ----------
function getBaseUrl(env) {
  switch (env) {
    case "qa":
      return "https://qa.myshop.com";        // return exits the whole function → no break needed
    case "staging":
      return "https://staging.myshop.com";
    default:
      return "https://myshop.com";
  }
}

const buildLoginUrl = (env) => `${getBaseUrl(env)}/login`;   // calls getBaseUrl inside

console.log(buildLoginUrl("qa")); //https://qa.myshop.com/login
console.log(buildLoginUrl("prod")); //https://myshop.com/login

// ---------- Part 2: passing a function INTO another function ----------
function runStep(stepName, stepFn) {
  console.log(`Step: ${stepName}`);
  stepFn();                                  // call the function we received
  console.log(`Done: ${stepName}`);
}

runStep("Open login page", () => {
  console.log("  navigating...");
});

//Step: Open login page
//  navigating...
//Done: Open login page

//***************************************************************************************/

// RULE: write your Guess first, then Actual under it, then ✅ or ❌

// (a) Trace buildLoginUrl("prod") in this style, then guess the 2 output lines of Part 1:
//     buildLoginUrl("prod") → calls getBaseUrl("prod") → ... → returns "..." → final "..."
//     Guess:
// → calls getBaseUrl("prod")
// → switch checks "prod"
// → no matching case
// → default executes
// → returns "https://myshop.com"
// → adds "/login"
// → returns "https://myshop.com/login"

// (b) Guess the 3 output lines of Part 2 (exact spaces!):
//     Guess:
//Step: Open login page
//  navigating...
//Done: Open login page

// (c) ⚠️ Add this at the bottom:
//         const doLogout = () => { console.log("  logging out..."); };
//         runStep("Logout", doLogout());
//     Note: doLogout() WITH () inside runStep(...).
//     Guess: which lines print, in which order, and does an error come? Error name?
//     Guess: //Step: Logout
//     Why: TypeError

const doLogout = () => { console.log("  logging out..."); }; // undefined
runStep("Logout", doLogout());

//****************************************************************/
function runStepNew(stepName, stepFnNew) {
  console.log(`Step: ${stepName}`);
  stepFnNew();                          // 👈 YAHAN () laga hai!
  console.log(`Done: ${stepName}`);
}

runStepNew("Logout", doLogout);         // yahan () NAHI hai → sirf function de rahe hain
