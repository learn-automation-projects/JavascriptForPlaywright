// Lesson 1.9 - Step 8: unique email generator (closure for test data)
// RULE: Guess (before run) → Actual (after run, copied exactly from screen) → ✅ or ❌ → Why

// ---------------------------------------------------------------
// (a) YOUR CODE (write below this comment):
//   Write createEmailGenerator(prefix, domain = "example.com")
//     - outer: keeps a counter that starts at 0
//     - returns an inner function that, on every call:
//         adds 1 to the counter
//         returns  `${prefix}_${counter}@${domain}`
//   Then paste EXACTLY these 6 lines below your function and run:
//
//     const nextAdmin = createEmailGenerator("admin");
//     const nextViewer = createEmailGenerator("viewer", "test.com");
//     console.log(nextAdmin());
//     console.log(nextAdmin());
//     console.log(nextViewer());
//     console.log(nextAdmin());
//
//   Expected output (must match EXACTLY):
//   admin_1@example.com
//   admin_2@example.com
//   viewer_1@test.com
//   admin_3@example.com
//
//   Actual:
// admin_1@example.com
// admin_2@example.com
// viewer_1@test.com
// admin_3@example.com

function createEmailGenerator(prefix, domain = "example.com") {
  let counter = 0;
  return function () {
    counter += 1;
    return `${prefix}_${counter}@${domain}`;
  }
}

const nextAdmin = createEmailGenerator("admin");
const nextViewer = createEmailGenerator("viewer", "test.com");

console.log(nextAdmin());
console.log(nextAdmin());
console.log(nextViewer());
console.log(nextAdmin());

//   ✅ / ❌ : ✅ 
//   (If ❌: fix your FUNCTION, not the 6 lines or the expected output.)


// (b) Why did viewer start from 1 even though admin was already at 2? (1 line, backpack story)
//   Why: kuki viewer first time call hua and uske liye counter 0 tha and fresh bacpack tha


// ---------------------------------------------------------------
// (c) ⚠️ BUGGY version (already written, do NOT change it). Read it, guess, then run.
//     Only ONE line moved compared to a correct generator.

function createEmailGeneratorBuggy(prefix) {
  return function () {
    let count = 0;                     // ⚠️ moved INSIDE the inner function
    count = count + 1;
    return `${prefix}_${count}@example.com`;
  };
}

const nextUser = createEmailGeneratorBuggy("user");
console.log(nextUser());
console.log(nextUser());
console.log(nextUser());

//   Guess (3 lines):
// user_1@example.com
// user_1@example.com
// user_1@example.com
//   Actual:
// user_1@example.com
// user_1@example.com
// user_1@example.com

//   ✅ / ❌ :✅
//   Why? (1-2 lines: which function runs on every nextUser() call, and what happens to count?)
//   Why: Anonymous function call hoga every time and har baar hmm count ko 0 se  initialize karwa rahe hai
//   What would go wrong in a real signup test that uses nextUser() for 3 users? (1 line)
//   Answer: email alrady exists error will come

// remove let count = 0;   line from inner function and move it into outer function
