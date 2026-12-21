// Lesson 1.12 - Step 4B DEMO: Arrow + destructured params, aur Playwright ka ({ page }) pattern
// Run: node 04-demo-playwright-fixtures.js

// ---------- Part A: arrow function mein destructured param ----------
const describeUser = ({ name, role = "viewer" }) => `${name} (${role})`; // ( ) zaroori
console.log("A1)", describeUser({ name: "Asha", role: "admin" }));
console.log("A2)", describeUser({ name: "Ravi" }));

// ---------- Part B: array methods ke callback mein ----------
const users = [
  { name: "Asha", role: "admin", active: true },
  { name: "Ravi", role: "viewer", active: false },
  { name: "Neha", role: "viewer", active: true },
];
console.log("B1)", users.map(
  ({ name }) => name // () => {}
));                 // har object se sirf name
console.log("B2)", users.filter(({ active }) => active).length);    // active wale kitne

const results = { login: "passed", cart: "failed" };
console.log("B3)", Object.entries(results).map(([test, status]) => `${test}=${status}`));

// ---------- Part C: FAKE Playwright `test` (andar se kaise kaam karta hai) ----------
// Asli Playwright yeh sab khud banata hai. Hum sirf samajhne ke liye fake bana rahe hain.
const fakePage = {
  goto(url) { console.log("   page.goto ->", url); },
};
const fakeRequest = {
  get(url) { console.log("   request.get ->", url); return { status: 200 }; },
};

function test(title, callback) {
  const fixtures = { page: fakePage, request: fakeRequest, baseURL: "https://staging.app.com" };
  console.log(`C) ▶ ${title}`);
  callback(fixtures); // EK object bheja, jisme saare fixtures hain
}

// Test 1: sirf page + baseURL chahiye
test("login page opens", ({ page, baseURL }) => {
  page.goto(`${baseURL}/login`);
});

// Test 2: sirf request chahiye
test("health API is up", ({ request }) => {
  const { status } = request.get("/api/health"); // return value bhi destructure
  console.log("   status:", status);
});

// Test 3: bina destructuring ke (chalega, par lamba)
test("home without destructuring", (fixtures) => {
  fixtures.page.goto(`${fixtures.baseURL}/home`);
});

// ---------- TRAP (sabse neeche) ----------
// Fixture ka naam galat (capital P) -> object mein "Page" key nahi
test("typo in fixture name", ({ Page }) => {
  Page.goto("/login");
});