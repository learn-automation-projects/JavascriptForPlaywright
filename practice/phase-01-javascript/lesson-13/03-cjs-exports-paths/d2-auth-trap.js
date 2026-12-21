// ============================================================
// Step 3 TASK – Part 2: auth department (isme ek BUG hai)
// Is file ko seedha run nahi karna. Ise tests\d3-task.js chalayegi.
// (c) tak is file ko MAT chhuna. (d) mein fix karna hai.
// ============================================================

function login(email) {
  return `Logged in: ${email}`;
}

// before: exports = { login }; // (d) mein SIRF yeh line badalni hai
exports.login = login;