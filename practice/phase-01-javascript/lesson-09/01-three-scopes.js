// Lesson 1.9 - Step 1: three scopes (global / function / block)
// RULE: Guess (before run) → Actual (after run, copied exactly) → ✅ or ❌ → Why

const baseUrl = "https://staging.app.com";      // GLOBAL scope (whole house / courtyard)

function openPage(path) {
  const fullUrl = `${baseUrl}${path}`;          // FUNCTION scope (room)

  if (path === "/login") {
    const message = "Login page opened";        // BLOCK scope (cupboard inside the room)
    console.log(message);
  }

  console.log(fullUrl);
}

openPage("/login");
openPage("/home");

// (a) Output (3 lines)
//   Guess:
// Login page opened
// https://staging.app.com/login
// https://staging.app.com/home

//   Actual:
// Login page opened
// https://staging.app.com/login
// https://staging.app.com/home

//   ✅ / ❌ : ✅ 

// (b) Inside openPage we used baseUrl, but baseUrl was NOT created inside openPage.
//     Why did it still work? (1 line, use the "room / window" story)
//   Answer: openPage apne room (function scope) ke andar se window ke through bahar dekhta hai, isliye woh Global Scope mein declared baseUrl ko access kar sakta hai.

// (c) Fill the trace for the line  `${baseUrl}${path}`  (copy this style):
//     path    → found inside openPage (parameter) → "/login"
//     baseUrl → not inside openPage → look outside → ...
//   Answer:
// path
// → found inside openPage (parameter) → "/login" baseUrl → not inside openPage → look outside (Global Scope) → found there → "https://staging.app.com"


// ===================== ⚠️ TRAP LINES: keep them at the BOTTOM =====================
// (d) Uncomment ONLY the line below, run, and copy the error NAME + MESSAGE exactly.
//     Why did it fail? (1 line)

console.log(fullUrl);

//   Guess (error name): ReferenceError
//   Actual (copy exactly): ReferenceError: fullUrl is not defined
//   ✅ / ❌ : ✅

//   Why: kuki fullUrl only function scopped hai and hmm isse outof the function use kar rahe hai
