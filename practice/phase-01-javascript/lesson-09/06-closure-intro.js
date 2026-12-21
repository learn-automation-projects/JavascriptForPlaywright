// Lesson 1.9 - Step 6: closure = a function that carries a backpack 🎒
// RULE: Guess (before run) → Actual (after run, copied exactly) → ✅ or ❌ → Why

function createGreeter(name) {
  const greeting = "Hello";

  return function () {                   // inner function is RETURNED (not called)
    return `${greeting}, ${name}!`;
  };
}

const greetAsha = createGreeter("Asha"); // createGreeter runs and FINISHES here

console.log(typeof greetAsha);           // line 1
console.log(greetAsha());                // line 2

// (a) Output of line 1 and line 2
//   Guess:
//  function
//  Hello, Asha!
//   Actual:
//  function
//  Hello, Asha!
//   ✅ / ❌ : ✅ 

// (b) Why does line 1 print what it prints? (1 line, think: what did createGreeter RETURN?)
//   Why: function show hua kuki createGreeter function me ek function return ho raha hai jiska koi name nhi hai

// (c) createGreeter has already FINISHED before line 2 runs.
//     Trace  name  inside the inner function (lookup style):
//     name → not inside inner function → look outside → ...
//   Trace:
// name
// → not inside inner function
// → look outside (createGreeter scope)
// → found name = "Asha"
//  Closure inner function ko uske outer lexical scope ke variables accessible rakhta hai, even after outer function has finished.


// (d) Add these 3 lines at the bottom of the file, guess, then run:
      const greetRavi = createGreeter("Ravi");
      console.log(greetRavi());
      console.log(greetAsha());
//   Did making greetRavi change what greetAsha says? Why? (1 line, "backpack" story)
//   Guess:
//  Hello, Ravi!
//  Hello, Asha!
//   Actual:
//  Hello, Ravi!
//  Hello, Asha!
//   ✅ / ❌ : ✅
//   Why: nhi karega change> greetAsha ke backpack mein "Asha" hai. and greetRavi ke backpack mein "Ravi" hai. Dono ke backpacks alag hain.
