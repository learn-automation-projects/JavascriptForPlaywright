// Lesson 1.12 - Step 3 DEMO: Array destructuring (position se nikaalna)
// Run: node 03-demo-array-destructuring.js

const browsers = ["chromium", "firefox", "webkit"];

// ---------- Part A: purana tareeka vs array destructuring ----------
const first1 = browsers[0];
const second1 = browsers[1];
console.log("A1)", first1, "|", second1);

const [first, second] = browsers; // [ ] = POSITION se, naam kuch bhi rakh lo
console.log("A2)", first, "|", second);

// ---------- Part B: skip (khaali comma) ----------
const [, , third] = browsers; // pehle 2 chhod do, teesra lo
console.log("B1)", third);

// ---------- Part C: default + extra position ----------
const [b1, b2, b3, b4 = "edge"] = browsers; // 4th position hai hi nahi -> default
console.log("C1)", b1, "|", b4);

const [x, y, z, w] = browsers; // default nahi diya
console.log("C2)", w); // array ke bahar -> undefined (error nahi)

// ---------- Part D: swap (2 variables ki value adla-badli) ----------
let primaryEnv = "staging";
let backupEnv = "qa";
[primaryEnv, backupEnv] = [backupEnv, primaryEnv];
console.log("D1)", primaryEnv, "|", backupEnv);

// ---------- Part E: [key, value] in for..of (1.11 wala, ab samjho) ----------
const results = { login: "passed", cart: "failed" };
console.log("E1)", Object.entries(results)); // array of [key, value] arrays

for (const [testName, status] of Object.entries(results)) { // array destructing  [testName, status]
  // har round mein ek chhota array aata hai, jaise ["login", "passed"]
  console.log("E2)", testName, "->", status);
}

// ---------- Part F: function 2 cheezein lautaaye (array mein) ----------
function getStatusAndBody() {
  return [200, { id: 7 }]; // fake API: [status, body]
}
const [apiStatus, body] = getStatusAndBody();
console.log("F1)", apiStatus, "|", body);

// ---------- TRAP (sabse neeche) ----------
// Object pe [ ] lagaya -> object position se nahi khulta
const user = { email: "qa@test.com", role: "admin" };
const [email] = user;
console.log("TRAP)", email);


// A1) chromium | firefox
// A2) chromium | firefox
// B1) webkit
// C1) chromium | edge
// C2) undefined
// D1) qa | staging
// E1) [ [ 'login', 'passed' ], [ 'cart', 'failed' ] ]
// E2) login -> passed
// E2) cart -> failed
// F1) 200 | { id: 7 }
// ...03-demo-array-destructuring.js:50
// const [email] = user;
//                 ^

// TypeError: user is not iterable

// 🧾 Short summary
// 	                      Object { }	                                Array [ ]
// Kaise nikalta hai	    naam (key) se	                              position se
// Variable ka naam	      key jaisa (ya rename key: naam)	            kuch bhi
// Skip	                  jo key nahi chahiye, likho hi mat	          khaali comma [, second]
// Missing	              undefined	                                  undefined
// Default	              { role = "viewer" }	                        [a, b = "edge"]
// Galat cheez pe lagaya	undefined/null pe Cannot destructure...	    object pe ... is not iterable