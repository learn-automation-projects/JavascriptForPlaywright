// Lesson 1.9 - Step 11: a method passed as a callback LOSES `this`
// RULE: Guess (before run) → Actual (after run, copied exactly from screen) → ✅ or ❌ → Why

const user = {
  name: "Asha",
  greet: function () {
    return `Hi, I am ${this.name}`;
  },
};

function runStep(stepFn) {             // same idea as Lesson 1.8: receives a callback
  console.log(stepFn());               // ⚠️ called WITHOUT a dot
}

console.log(user.greet());             // line 1: called WITH a dot

const greetFn = user.greet;            // envelope copied (no ())
console.log(greetFn());                // line 2: called WITHOUT a dot

runStep(user.greet);                   // line 3: envelope passed as a callback

// (a) Output (3 lines) ⚠️ for line 2 and 3: who is before the dot when the function RUNS?
//   Guess:
//  Hi, I am Asha
//  Hi, I am undefined
//  Hi, I am undefined
//   Actual:
//  Hi, I am Asha
//  Hi, I am undefined
//  Hi, I am undefined
//   ✅ / ❌ : ✅ 

// (b) Why does line 2 NOT print Asha? (1 line, "who is before the dot?")
//   Why: kuki yaha greet ka envelop bana and callnhi hua to assign hua greetFn ko and jab ye as function
// call hua to uske pass name kuch tha hi nhi

// (c) APNA CODE (is comment ke neeche likho):
//     Kaam: runStep ko aise call karo ki screen pe  Hi, I am Asha  print ho.
//     Rule 1: upar ka  user  object aur  runStep  function BILKUL mat badlo.
//     Rule 2: sirf ek nayi line likhni hai, jisme runStep( ... ) call ho.
//     Hint:  runStep(user.greet)  ki jagah  runStep( ek chhota arrow function )  do,
//            aur us arrow ke andar  user.greet()  DOT ke saath likho.
//            Arrow ka shape (1.8):   () => kuchKaam()
runStep(() => user.greet());
//   Actual (run karke screen se copy):   Hi, I am Asha
//   ✅ / ❌ :  ✅
//   Yeh kaam kyun karta hai? (1 line: ab greet() chalte waqt DOT se pehle kaun hai?)
//   Why: kuki dot se pahle ab user object hai and object me name property hai to waha se value aa jayegi

