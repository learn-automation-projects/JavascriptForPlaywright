// Lesson 1.10 - Step 3: push, pop, unshift, shift
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Method   Kahan	            Return	        Khaali array pe
// push	    peeche jodo	        nayi length	    (jod deta hai)
// pop	    peeche se hatao	    hataya item	    undefined
// unshift	aage jodo	        nayi length	    (jod deta hai)
// shift	aage se hatao	    hataya item	    undefined

const steps = ["login", "search"];

// ---------- (a) ADD: push (peeche) + unshift (aage) ----------
steps.push("checkout");
console.log(steps);

steps.unshift("open app");
console.log(steps);

// (a) Dono console.log ka output kya aayega? (2 lines)
//   Guess: [ 'login', 'search', 'checkout' ] and [ 'open app', 'login', 'search', 'checkout' ]
//   Actual:
// [ 'login', 'search', 'checkout' ]
// [ 'open app', 'login', 'search', 'checkout' ]
//   ✅ / ❌ :  ✅ 


// ---------- (b) REMOVE: pop (peeche se) + shift (aage se) ----------
const removedLast = steps.pop();
console.log("pop gave:", removedLast); //pop gave: checkout

const removedFirst = steps.shift();
console.log("shift gave:", removedFirst); // shift gave: open app

console.log(steps); // [ 'login', 'search' ]

// (b) Upar ki 3 lines ka output kya aayega?
//     Hint: har line ke baad steps array kaisa dikhta hai, woh pehle trace karo:
//     pop ke baad   steps = ?
//     shift ke baad steps = ?

//   Trace:
// pop ke baad:
// steps = ["open app", "login", "search"]

// shift ke baad:
// steps = ["login", "search"]

//   Guess:
// pop gave: checkout
// shift gave: open app
// [ 'login', 'search' ]
//   Actual:
// pop gave: checkout
// shift gave: open app
// [ 'login', 'search' ]
//   ✅ / ❌ : ✅ 


// ---------- (c) ⚠️ TRAP: push kya RETURN karta hai? ----------
const result = steps.push("logout");
console.log("push gave:", result); // push gave: 3
console.log(steps); // [ 'login', 'search', 'logout' ]

// (c) Output kya aayega? (2 lines) Dhyan se: result mein array aayega ya kuch aur?
//   Guess:
// push gave: 3
// [ 'login', 'search', 'logout' ]
//   Actual:
// push gave: 3
// [ 'login', 'search', 'logout' ]

//   ✅ / ❌ : ✅ 
//   Why (1 line): push ne yeh value kyun di?
//   Answer: new length of an array


// ---------- (d) Khaali array pe pop ----------
const empty = [];
console.log(empty.pop());

// (d) empty ek khaali array hai (0 items). pop() last item hata ke deta hai,
//     par yahan koi item hai hi nahi.
//     Sawaal: console.log(empty.pop()) kya print karega?
//       Option 1: error (crash)    Option 2: koi value
//     Value lage toh woh value bhi likho.
//     Yaad karo: Step 1 (c) mein browsers[10] (jo item hai hi nahi) ne error nahi diya tha,
//     undefined diya tha.
//   Guess:undefined
//   Actual: undefined
//   ✅ / ❌ :  ✅
