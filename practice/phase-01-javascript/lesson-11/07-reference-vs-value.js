// Lesson 1.11 - Step 7 TASK: reference vs value
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 07-reference-vs-value.js

// (a) Primitive (number)
let retries1 = 3;
let retries2 = retries1;
retries2 = 5;
console.log("a)", retries1, retries2);
//   Guess: a) 3 5
//   Actual: a) 3 5
//   ✅ / ❌ :  ✅


// (b) Object
const baseConfig = { browser: "chromium", headless: true };
const runConfig = baseConfig;
runConfig.headless = false;

console.log("b1)", baseConfig.headless); // false
console.log("b2)", runConfig.headless); // false
console.log("b3)", baseConfig === runConfig); // true
//     Pehle yeh batao: is code mein { } kitni baar likha hai? Toh memory mein kitne objects (ghar) bane?  → 1 baar and 1 ghar
//   Guess:
// b1) false
// b2) false
// b3) true
//   Actual:
// b1) false
// b2) false
// b3) true

//   ✅ / ❌ : ✅
//   Why (1 line): humne sirf runConfig badla, phir baseConfig.headless kyun badla?
//                 (apne shabdon mein, "address" ya "ghar" word use karke)
//   Answer: baseConfig aur runConfig dono ek hi ghar (object) ka address rakhte hain, 
// isliye runConfig.headless change karne par usi ghar ki value change hoti hai aur
//  baseConfig.headless bhi false ho jata hai.


// (c) === kya compare karta hai?
const list = [2, 3];
const sameList = list;

console.log("c1)", [2, 3] === [2, 3]); // false
console.log("c2)", sameList === list); // true
console.log("c3)", list[0] === [2, 3][0]); // true
console.log("c4)", { id: 1 } === { id: 1 }); // false
console.log("c5)", { id: 1 } == { id: 1 });   // ⚠️ == (2 equal sign) // false

//     Hint c3: list[0] kya RETURN karta hai? array ya number?  [2, 3][0] kya?
//     Hint c5: == type badal ke compare karta hai (1.4). Par dono taraf object hai, type same hai.
//              Toh yahan bhi address hi compare hoga ya content?
//   Guess:
// c1) false
// c2) true
// c3) true
// c4) false
// c5) true
//   Actual:
// c1) false
// c2) true
// c3) true
// c4) false
// c5) false
//   ✅ / ❌ : ❌ 
//   Why (1 line): c1 false, c2 true. Dono mein [2, 3] hi hai. EXACT farq kya hai?
//   Answer:c1 me 2 array ka refferance alag alag hai iss liye false and c2 me list and sameList
// ka referracne 1 hi hai iss liye true


// (d) Array: same trap
const stepsBefore = ["login", "cart"];
const stepsAfter = stepsBefore; // true
stepsAfter.push("logout");

console.log("d1)", stepsBefore); // [ 'login', 'cart', 'logout' ]
console.log("d2)", stepsBefore.length); // 3
//     Pehle yeh batao: stepsAfter = stepsBefore line ne naya array banaya? (haan / nahi)  → nhi
//   Guess:
// d1) [ 'login', 'cart', 'logout' ]
// d2) 3
//   Actual:
// d1) [ 'login', 'cart', 'logout' ]
// d2) 3
//   ✅ / ❌ : ✅
//   Sawaal: ek test ka naam hai "stepsBefore mein sirf 2 steps hone chahiye".
//           Yeh code ke baad woh test pass hoga ya fail? Kyun? (1 line)
//   Answer: Test fail hoga, kyunki stepsAfter aur stepsBefore dono ek hi array (ghar) 
// ko point karte hain, aur push("logout") karne se original array mein bhi 3 steps ho jaate hain.
