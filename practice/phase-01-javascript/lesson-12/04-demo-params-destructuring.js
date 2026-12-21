// Lesson 1.12 - Step 4A DEMO: Destructuring in function parameters
// Run: node 04-demo-params-destructuring.js

// ---------- Part A: purana tareeka vs params mein destructuring ----------
function loginOld(user) {
  console.log("A1) login with", user.email, "/", user.password);
}

function login({ email, password }) { // object aate hi wahin khol diya
  console.log("A2) login with", email, "/", password);
}

const adminUser = { email: "admin@test.com", password: "Admin@1", role: "admin" };
loginOld(adminUser);
login(adminUser); // role bhi bheja, par function ne sirf email + password nikaala

// A1) login with admin@test.com / Admin@1
// A2) login with admin@test.com / Admin@1

// ---------- Part B: position wale params vs object param ----------
function createUserByPosition(email, role, active) {
  console.log("B1)", email, "|", role, "|", active);
}
createUserByPosition("qa@test.com", true, "admin"); // galti se order ulta -> galat data, koi error nahi

function createUser({ email, role, active }) {
  console.log("B2)", email, "|", role, "|", active);
}
createUser({ active: true, role: "admin", email: "qa@test.com" }); // order kuch bhi, naam se match

// B1) qa@test.com | true | admin
// B2) qa@test.com | admin | true

// ---------- Part C: params mein default ----------
function buildUser({ name, role = "viewer", active = true }) {
  return { name, role, active };
}
console.log("C1)", buildUser({ name: "Asha" }));
console.log("C2)", buildUser({ name: "Ravi", role: "admin" }));
console.log("C3)", buildUser({ name: "Neha", active: false }));

// C1) { name: 'Asha', role: 'viewer', active: true }
// C2) { name: 'Ravi', role: 'admin', active: true }
// C3) { name: 'Neha', role: 'viewer', active: false }

// ---------- Part D: poora object hi na bheja toh? -> `= {}` ----------
function buildSafeUser({ name = "guest", role = "viewer" } = {}) {
  return { name, role };
}
console.log("D1)", buildSafeUser()); // kuch nahi bheja -> {} use hua -> andar ke default
// D1) { name: 'guest', role: 'viewer' }

// ---------- TRAP (sabse neeche) ----------
console.log("TRAP)", buildUser()); // buildUser mein `= {}` nahi hai

// ...04-demo-params-destructuring.js:29
// function buildUser({ name, role = "viewer", active = true }) {
//                      ^

// TypeError: Cannot destructure property 'name' of 'undefined' as it is undefined.
//     at buildUser (...04-demo-params-destructuring.js:29:22)
//     at Object.<anonymous> (...04-demo-params-destructuring.js:43:22)