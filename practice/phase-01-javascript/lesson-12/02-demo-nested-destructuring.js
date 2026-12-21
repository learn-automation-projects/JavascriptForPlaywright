// Lesson 1.12 - Step 2A DEMO: Nested destructuring (box ke andar box)
// Run: node 02-demo-nested-destructuring.js

const config = {
  use: {
    baseURL: "https://staging.app.com",
    viewport: { width: 1280, height: 720 },
  },
  retries: 2,
};

// ---------- Part A: purana tareeka (1.11) ----------
const width1 = config.use.viewport.width;
console.log("A1)", width1);
// A1) 1280

// ---------- Part B: ek level andar ----------
const { use: { baseURL } } = config; // "use" box kholo, uske andar se baseURL nikaalo
console.log("B1)", baseURL);
// B1) https://staging.app.com

// ---------- Part C: do level andar ----------
const { use: { viewport: { width, height } } } = config;
console.log("C1)", width, "|", height);
// C1) 1280 | 720

// ---------- Part D: nested + bahar wali key ek saath ----------
const { retries, use: { viewport: { width: w } } } = config;
console.log("D1)", retries, "|", w);
// D1) 2 | 1280

// ---------- Part E: nested + default ----------
const { use: { headless = true } } = config; // use mein headless nahi hai -> default
console.log("E1)", headless);
// E1) true

// ---------- Part F: API response jaisa data ----------
const apiResponse = { status: 200, body: { data: { id: 7, email: "qa@test.com" } } };
const { status, body: { data: { id, email } } } = apiResponse;
console.log("F1)", status, "|", id, "|", email);
// F1) 200 | 7 | qa@test.com

// ---------- TRAP (sabse neeche, kyunki yeh crash karega) ----------
// Nested destructuring mein "use" sirf RASTA hai, variable nahi bana.
console.log("TRAP)", use); // ReferenceError: use is not defined
