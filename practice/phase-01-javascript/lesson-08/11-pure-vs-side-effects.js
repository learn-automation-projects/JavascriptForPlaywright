// Lesson 1.8 - Step 11: pure functions vs side effects (light)

let total = 0;                       // lives OUTSIDE the function

function addToTotal(price) {         // changes something outside → side effect
  total += price;
  return total;
}

const add = (a, b) => a + b;         // uses only its inputs, changes nothing outside

console.log(addToTotal(100));        // line 1
console.log(addToTotal(100));        // line 2 (same input as line 1!)
console.log(add(2, 3));              // line 3
console.log(add(2, 3));              // line 4 (same input as line 3!)

// RULE: Guess (before run) → Actual (after run) → ✅ or ❌

// (a) 4 output lines
//     Guess:
// Line 1: 100
// Line 2: 200
// Line 3: 5
// Line 4: 5
//     Actual:
// Line 1: 100
// Line 2: 200
// Line 3: 5
// Line 4: 5
//     ✅/❌:✅

// (b) Which function is PURE: addToTotal or add? Why (one line)?
// add() hamesha same output (calculator jaisa: 2 + 3 hamesha 5). and Bahar kuch nahi badalta:

// (c) ⚠️ Is this function pure? Why? // not Pure greet ke andar console.log hai, 
// jo screen pe print karta hai. Print karna = function ke bahar ki duniya mein kuch karna 
// = side effect 🌊. Aur yeh kuch return bhi nahi karta (undefined).
//     const greet = (name) => console.log(`Hi ${name}`);

