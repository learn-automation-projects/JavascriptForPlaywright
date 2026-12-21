// Lesson 1.8 - Step 7: function declaration vs function expression

// Both calls are written BEFORE the functions. Will they work?

console.log(add(2, 3));                 // call A: before a DECLARATION

function add(a, b) {                    // DECLARATION
  return a + b;
}

// console.log(multiply(2, 3));            // call B: before an EXPRESSION

const multiply = function (a, b) {      // EXPRESSION: function stored in a const box
  return a * b;
};

// (a) Call A: output guess + why:
// 5 kuki Declarations poori tarah hoisted hoti hain


// (b) Call B: output or error? If error, write the error NAME. Why?
// ReferanceError "Cannot access 'multiply' before initialization" const expressions hoisted nahi hoti hain.

// (c) Move call B so it is BELOW the  const multiply = ...  block. Output guess, then run:

console.log(multiply(2, 3));  
// 3*2 = 6