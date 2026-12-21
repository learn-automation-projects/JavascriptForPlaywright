// Lesson 1.8 - Step 1: declare once, call many times

// DECLARATION: recipe is written in the cookbook (nothing runs yet)
function printLoginSteps() {
  console.log("Open login page");
  console.log("Enter username and password");
  console.log("Click Login");
}

// CALLS: now the recipe is actually cooked
console.log("Test 1 starts");
printLoginSteps();
console.log("Test 2 starts");
printLoginSteps();

// (a) Your guess - full output, line by line:
// Test 1 starts
// Open login page
// Enter username and password
// Click Login
// Test 2 starts
// Open login page
// Enter username and password
// Click Login

// (b) Your guess - if BOTH calls are commented out:
console.log("Test 1 starts");
// printLoginSteps();
console.log("Test 2 starts");
// printLoginSteps();
// Test 1 starts
// Test 2 starts

// (c) Your guess - if a call is written without () like: printLoginSteps; agar () na ho to koi error 
// nhi bs point karta hai method ko call nhi karta
console.log("Test 1 starts");
printLoginSteps;
console.log("Test 2 starts");
printLoginSteps;
