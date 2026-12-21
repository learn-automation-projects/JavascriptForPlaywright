// Lesson 1.12 - Step 2B DEMO: undefined trap + fix
// Run: node 02-demo-destructure-trap.js
//
// Destructuring = "box kholo". Agar box hi nahi hai (undefined / null) -> kya khologe? -> TypeError

const users = [
  { role: "admin", email: "admin@test.com" },
  { role: "viewer", email: "viewer@test.com" },
];

// ---------- Part A: find kuch nahi dhoondh paaya ----------
const manager = users.find((u) => u.role === "manager");
console.log("A1)", manager); // find ko match nahi mila -> undefined

// manager = {} nhi undefined
// A1) undefined

// ---------- Part B: Fix 1 -> `?? {}` (box nahi mila toh khaali box do) ----------
const { email: managerEmail = "no-email" } = manager ?? {};
console.log("B1)", managerEmail);
// B1) no-email

// ---------- Part C: nested mein bahar wala box missing ----------
const config = { retries: 2 }; // "use" box hai hi nahi

// Fix 2 -> rasta (path) pe `= {}` default
const { use: { viewport } = {} } = config;
console.log("C1)", viewport);

const { use: { headless = true } = {} } = config;
console.log("C2)", headless);

// 1.11 wala tareeka bhi yahi kaam karta hai
console.log("C3)", config.use?.viewport);

// C1) undefined
// C2) true
// C3) undefined

// ---------- TRAPS (sabse neeche) ----------
// TRAP 1 (comment mein hai, chalake dekhna ho toh // hata do):
// const { name } = undefined;
//   -> TypeError: Cannot destructure property 'name' of 'undefined' as it is undefined.

// TRAP 2 (comment mein hai):
// const { use: { viewport: vp } } = config;
//   -> TypeError: Cannot read properties of undefined (reading 'viewport')

// TRAP 3 (yeh chalega aur crash karega):
const found = users.find((u) => u.role === "manager");
const { email } = found;
console.log("TRAP3)", email); // yahan tak pahunchega hi nahi

// ...02-demo-destructure-trap.js:43
// const { email } = found;
//         ^

// TypeError: Cannot destructure property 'email' of 'found' as it is undefined.