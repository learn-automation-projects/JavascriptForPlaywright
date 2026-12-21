// Lesson 1.12 - Step 6B DEMO: Rest in destructuring + spread vs rest pehchaan
// Run: node 06-demo-rest-destructuring.js

const user = { email: "qa@test.com", password: "Secret@123", role: "admin", token: "abc123" };

// ---------- Part A: object se password hatao (log karne se pehle) ----------
// LONG: copy banao, phir copy se delete karo
const safeLong = { ...user };
delete safeLong.password;
console.log("A1)", safeLong);

// SHORT: password alag nikaalo, BAAKI sab ek naye object (thaile) mein
const { password, ...safeUser } = user;
console.log("A2)", safeUser);
console.log("A3) password variable =", password);
console.log("A4) user safe?", user);          // original nahi badla

// ---------- Part B: ek se zyada cheezein hatao ----------
const { password: pw, token, ...publicData } = user;   // rename bhi chalta hai (naam takraaye nahi)
console.log("B1)", publicData);

// ---------- Part C: array mein rest ----------
const steps = ["open", "login", "search", "checkout"];
// LONG
const firstLong = steps[0];
const othersLong = steps.slice(1);
console.log("C1)", firstLong, "|", othersLong);
// SHORT
const [first, ...others] = steps;
console.log("C2)", first, "|", others);

const [a, b, ...rest] = ["x"];               // kam items -> rest khaali array
console.log("C3)", a, "|", b, "|", rest);

// ---------- Part D: Playwright report jaisa ----------
const failures = ["checkout timeout", "cart 500", "search empty"];
const [firstFailure, ...otherFailures] = failures;
console.log("D1)", `First failure: ${firstFailure} (+${otherFailures.length} more)`);

// ---------- Part E: SPREAD vs REST -> position se pehchaano ----------
const nums = [1, 2, 3];
const copy = [...nums];                       // = ke RIGHT, naye [ ] mein   -> SPREAD (khola)
const [one, ...restNums] = nums;              // = ke LEFT (destructuring)   -> REST   (bhara)
console.log("E1)", Math.max(...nums));        // function CALL mein          -> SPREAD (khola)
function collect(...items) { return items; }  // function DEFINITION mein    -> REST   (bhara)
console.log("E2)", copy, "|", restNums, "|", collect(4, 5));


//-----------------------------------------------------------------------------------

// ... kahan likha hai	                                Kya hai	        Kaam
// -------------------------------------------------------------------------------------------
// = ke right side, naye [ ] ya { } ke andar	        SPREAD	        📦 → 🍎🍌🍇 box khola
// function call ke andar: f(...arr)	                SPREAD	        📦 → 🍎🍌🍇 box khola
// = ke left side (destructuring)	                    REST	        🍎🍌🍇 → 🛍️ thaile mein bhara
// function definition ke parameter mein:           	REST	        🍎🍌🍇 → 🛍️ thaile mein bhara
// function f(...x)