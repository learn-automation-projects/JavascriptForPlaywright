// Lesson 1.8 - Step 8: arrow functions (full form + short form)

// Step 7 style: function expression
const add1 = function (a, b) {
  return a + b;
};

// Arrow FULL form: drop the word "function", put => after ()
const add2 = (a, b) => {
  return a + b;
};

// Arrow SHORT form: only one expression → no { }, no return (implicit return)
const add3 = (a, b) => a + b;

// No parameters → () is still needed
const getEnv = () => "staging";

console.log(add1(1, 2));
console.log(add2(2, 3));
console.log(add3(3, 4));
console.log(getEnv());

// (a) Output guess, line by line:
// 3
// 5
// 7
// staging

// (b) ⚠️ Add this at the bottom, then guess + run:
//     const add4 = (a, b) => { a + b; };
//     console.log(add4(5, 5));
//     Output guess + why:

const add4 = (a, b) => { a + b };
console.log(add4(5, 5)); // undefined because return nhi hai mention

// (c) YOUR CODE (write below this comment):
//   Rewrite buildEmail from Step 5 as an arrow function in SHORT form (no { }, no return word):
//     const buildEmail = (prefix, domain = "test.com") => ...
//   Then:
//     const email = buildEmail("qa");
//     console.log(email);
//   Expected output (must match EXACTLY):
//   qa@test.com

const buildEmail = (prefix, domain = "test.com") => `${prefix}@${domain}`;

const email = buildEmail("qa");
console.log(email);