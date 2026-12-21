// Lesson 1.12 - Step 4 DEMO: chhota code ko LAMBA karke padho (unfold)
// Run: node 04-demo-unfold.js
// Chaaron version ka kaam BILKUL same hai. Sirf likhne ka tareeka chhota hota gaya.

const fixtures = { page: "PAGE-TOOL", request: "REQUEST-TOOL", baseURL: "https://qa.app.com" };

function test(title, callback) {
  console.log("▶", title);
  callback(fixtures);
}

// ---------- Version 1: sabse LAMBA (har kaam alag line) ----------
function createUserTest(allFixtures) {        // 1) naam wala normal function
  const request = allFixtures.request;        // 2) object se request nikaala (1.11 dot)
  console.log("   V1 request =", request);
}
test("V1 create user API", createUserTest);   // 3) function ka NAAM bheja (bina ())

// ---------- Version 2: dot ki jagah destructuring (andar) ----------
function createUserTest2(allFixtures) {
  const { request } = allFixtures;            // Step 1 wala destructuring
  console.log("   V2 request =", request);
}
test("V2 create user API", createUserTest2);

// ---------- Version 3: destructuring parameter pe hi ----------
function createUserTest3({ request }) {       // Step 4A: parameter pe khol diya
  console.log("   V3 request =", request);
}
test("V3 create user API", createUserTest3);

// ---------- Version 4: naam hatao, arrow seedha andar likh do (Playwright style) ----------
test("V4 create user API", ({ request }) => {
  console.log("   V4 request =", request);
});
