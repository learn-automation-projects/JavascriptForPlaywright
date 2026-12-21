// Lesson 1.11 - Step 8 TASK: function parameter + mutation trap
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 08-function-mutation.js

// (a) Primitive bheja
function doubleTimeout(t) {
  t = t * 2;
  return t;
}
const timeout = 5000;
const doubled = doubleTimeout(timeout); // 10000
console.log("a)", timeout, doubled);
//   Guess: a) 5000 10000
//   Actual: a) 5000 10000
//   ✅ / ❌ :  ✅ 


// (b) Object bheja, function ne andar badla
function addToken(headers) {
  headers.Authorization = "Bearer abc";
  return headers;
}
const baseHeaders = { Accept: "application/json" };
const authHeaders = addToken(baseHeaders);

console.log("b1)", baseHeaders);
console.log("b2)", authHeaders === baseHeaders); // false
//     Pehle yeh batao: addToken ne NAYA object banaya? (haan / nahi)  →
// b1) { Accept: 'application/json', Authorization: 'Bearer abc' }
// b2) true
//   Actual:
// b1) { Accept: 'application/json', Authorization: 'Bearer abc' }
// b2) true
//   ✅ / ❌ :  ✅ 
//   Why (1 line): humne baseHeaders ko seedha nahi badla, phir usme Authorization kaise aa gaya?
//   Answer: hmne yaha pr mutation ki hai, ek object hmare pass tha and ek function me key and value
// to vo add ho gaya baseHeaders object me

// check lesson-11/08-demo-addtoken-trace.js file for why


// (c) Do functions, dono "cart khaali" karne ki koshish karte hain
function clearCartA(cart) {
  cart = [];               // parameter ko NAYA array diya
}
function clearCartB(cart) {
  cart.splice(0, cart.length);   // 1.10: splice original se items KAATTA hai
}

const cart1 = ["shoes", "bag"];
clearCartA(cart1);
console.log("c1)", cart1); //c1) [ 'shoes', 'bag' ];

const cart2 = ["shoes", "bag"];
clearCartB(cart2);
console.log("c2)", cart2); // c2) [] 
//     Socho: kaunsa function GHAR ke andar badlav karta hai (mutation), cart2
//            aur kaunsa sirf apni chit pe naya address likhta hai (reassignment)? cart1
//   Guess:
// c1) [ 'shoes', 'bag' ]
// c2) []
//   Actual:
// c1) [ 'shoes', 'bag' ]
// c2) []
//   ✅ / ❌ : ✅
//   Why (1 line): c1 aur c2 mein alag result kyun? Har function ne EXACT kya kiya?
//   Answer: 
// cart = [] → Reassignment (original array safe).
// cart.splice(0, cart.length) → Mutation (original array change).


// (d) Kaam: addToken ka SAFE version likho.
//     Upar wala addToken mat chhedo. Neeche ek NAYA function likho: addTokenSafe(headers)
//     Rule 1: original headers object ko badalna NAHI hai (headers.xyz = ... nahi likhna).
//     Rule 2: ek NAYA object return karo jisme 2 keys hon:
//               Accept        → headers ka Accept
//               Authorization → "Bearer xyz"
//     Neeche ki lines already likhi hain, unhe rehne do.
//     Expected output:
//       d1) { Accept: 'application/json' }
//       d2) { Accept: 'application/json', Authorization: 'Bearer xyz' }
//       d3) false

// YOUR CODE (function):
function addTokenSafe(headers) {
  headers = { Accept: 'application/json', Authorization: 'Bearer xyz' }
  return headers;
}

function addTokenSafe2(headers) {
  return { Accept: headers.Accept, Authorization: "Bearer xyz" };
}

const plainHeaders = { Accept: "application/json" };
const htmlHeaders = { Accept: "text/html" };

const safeHeaders = addTokenSafe(plainHeaders);
console.log("d1)", plainHeaders);
console.log("d2)", safeHeaders);
console.log("d3)", safeHeaders === plainHeaders);

console.log("1) aapka version :", addTokenSafe(htmlHeaders)); // Accept is static
console.log("2) headers.Accept:", addTokenSafe2(htmlHeaders)); // Accept is dynamic
//   Guess:
// d1) { Accept: 'application/json' }
// d2) { Accept: 'application/json', Authorization: 'Bearer xyz' }
// d3) false
//   Actual:
// d1) { Accept: 'application/json' }
// d2) { Accept: 'application/json', Authorization: 'Bearer xyz' }
// d3) false
//   ✅ / ❌ :  ✅
//   Sawaal: d3 false aana kyun ACHHA hai? (1 line, test data ke context mein)
//   Answer: kuki yaha dono object alag alag hai reassignment hai mutation nhi, agar mutation 
// hoti to data update hone ki wajha se or testcases fail ho jate
