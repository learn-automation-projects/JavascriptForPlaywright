// Lesson 1.12 - Step 1 DEMO: Object destructuring (basic, rename, default)
// Run: node 01-demo-object-destructuring.js

const user = { email: "qa@test.com", role: "admin", password: "Secret@123" };

// ---------- Part A: purana tareeka vs destructuring ----------
// Old way (1.11): har key ke liye alag line
const email1 = user.email;
const role1 = user.role;
console.log("A1)", email1, "|", role1);

// New way: ek line, same kaam
const { email, role } = user;
console.log("A2)", email, "|", role);

// A1) qa@test.com | admin
// A2) qa@test.com | admin

// ---------- Part B: order matter nahi karta, NAAM matter karta hai ----------
const { password, email: e } = user; // order ulta, phir bhi sahi value
console.log("B1)", password, "|", e);

const { mail } = user; // "mail" naam ki key user mein hai hi nahi
console.log("B2)", mail); // missing key -> undefined (error nahi)

// B1) Secret@123 | qa@test.com
// B2) undefined

// ---------- Part C: rename (key ka naam : naya variable ka naam) ----------
const { role: userRole } = user; // key "role" uthao, variable ka naam "userRole"
console.log("C1)", userRole);
// console.log(role) yahan bhi chalega kyunki upar A2 mein "role" bana tha.
// Rename wali line ne "role" naam ka koi naya variable NAHI banaya.

// C1) admin

// ---------- Part D: default (sirf undefined pe lagta hai) ----------
const config = { baseURL: "https://staging.app.com", retries: 0, browser: null };

const { baseURL, timeout = 30000 } = config; // timeout missing -> default
console.log("D1)", baseURL, "|", timeout);

const { retries = 2 } = config; // retries = 0 hai (undefined nahi) -> default NAHI lagta
console.log("D2)", retries);

const { browser = "chromium" } = config; // null bhi undefined nahi -> default NAHI lagta
console.log("D3)", browser);

// D1) https://staging.app.com | 30000
// D2) 0
// D3) null

// ---------- Part E: rename + default ek saath ----------
const { timeout: waitMs = 5000 } = config; // key "timeout" missing -> default 5000, naam waitMs
console.log("E1)", waitMs);

//E1) 5000