// Lesson 1.8 - Step 4: catch the returned value (last step!) and use it

function buildEmail(prefix) {
  return `${prefix}@test.com`;
}

// ❌ Value is returned... but nobody catches it → lost
buildEmail("admin");

// ✅ Catch it in a box, then use it
const adminEmail = buildEmail("admin");
console.log(`Filling email: ${adminEmail}`); //Filling email: admin@test.com

// ✅ Or use it directly where the value is needed
console.log(`Filling email: ${buildEmail("viewer")}`); //Filling email: viewer@test.com

// (a) Full output guess, line by line:
// Filling email: admin@test.com
// Filling email: viewer@test.com

// (b) YOUR CODE (write below this comment):
//   1. Write a function getFullName(first, last) that RETURNS the full name, e.g. "Ravi Kumar"
//   2. Call it with "Ravi", "Kumar" and store the result in const fullName
//   3. Print it with console.log
//   Expected output (must match EXACTLY):
//   Welcome, Ravi Kumar

function getFullName(first, last) {
  return `${first} ${last}`;
}

const fullName = getFullName("Ravi", "Kumar");
console.log(`Welcome, ${fullName}`);

// (c) ⚠️ If inside getFullName you write console.log(...) instead of return,
// //     what will the "Welcome, ..." line show? Guess first, then try it and change it back.

function getFullNameNew(first, last) {
  console.log(`${first} ${last}`);
}

const fullNamePrint = getFullNameNew("Ravi", "Kumar");
console.log(`Welcome, ${fullNamePrint}`); // Welcome, undefined