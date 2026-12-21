// Lesson 1.8 - Step 6: early return / guard clauses

function checkUsername(username) {
  if (!username) {
    return "Username is required";   // guard 1: exit door
  }
  if (username.length < 3) {
    return "Username too short";     // guard 2: exit door
  }
  return "OK";                       // happy path (main exit)
}

console.log(checkUsername(""));      // call 1 // Username is required
console.log(checkUsername());        // call 2 // Username is required
console.log(checkUsername("ab"));    // call 3 // Username too short
console.log(checkUsername("ravi"));  // call 4 // OK

// (a) Trace each call in this style, then write the output:
//     Call 1: username = "" → !username = true → returns "Username is required"
//     Call 2: username = undefined → !username = true → returns "Username is required"
//     Call 3: username = "ab" → !username = false → Second condition: username.length < 3 → 2 < 3 = true → returns "Username too short"
//     Call 4: username = "ravi" → !username = false → 4 < 3 → false → returns "OK"

// Username is required
// Username is required
// Username too short
// OK

// (b) ⚠️ Add this line just AFTER  return "OK";  (still inside the function):
//         console.log("Checked!");
//     Will "Checked!" ever print? Why? Guess first, then run.:
// No "Checked!" kabhi print nahi hoga. return execute hote hi function immediately exit ho jata hai.

function checkUsernameNew(username) {
  if (!username) {
    return "Username is required";   // guard 1: exit door
  }
  if (username.length < 3) {
    return "Username too short";     // guard 2: exit door
  }
  return "OK";                       // happy path (main exit)
  console.log("Checked!");
}

checkUsernameNew("shubham");

// (c) YOUR CODE (write below this comment):
//   Write validateAge(age) with guard clauses:
//     - age not given        → return "Age is required"
//     - age less than 18     → return "Too young"
//     - otherwise            → return "Allowed"
//   Then run exactly these 4 lines:
//     console.log(validateAge());
//     console.log(validateAge(15));
//     console.log(validateAge(25));
//     console.log(validateAge(0));
//   Expected output (must match EXACTLY):
//   Age is required
//   Too young
//   Allowed
//   Too young

function validateAge(age) {
  if (age === undefined) {
    return "Age is required";
  }
  if (age < 18) {
    return "Too young";
  }
  return "Allowed";
}

console.log(validateAge());
console.log(validateAge(15));
console.log(validateAge(25));
console.log(validateAge(0));