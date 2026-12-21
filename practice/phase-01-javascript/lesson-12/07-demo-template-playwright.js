// Lesson 1.12 - Step 7B DEMO: Template literals -> URL, selector, log message (Playwright jaisa)
// Run: node 07-demo-template-playwright.js

// Fake page (asli Playwright nahi, sirf dikhane ke liye ki string kahan jaati hai)
const page = {
  goto(url) { console.log("    page.goto ->", url); },
  locator(selector) { console.log("    page.locator ->", selector); },
};

const baseURL = "https://staging.shop.com";

// ---------- Part A: URL banana ----------
const userId = 42;
// LONG
const urlLong = baseURL + "/api/users/" + userId + "/orders";
// SHORT
const urlShort = `${baseURL}/api/users/${userId}/orders`;
console.log("A1)", urlLong);
console.log("A2) same?", urlLong === urlShort);
page.goto(`${baseURL}/products/${userId}`);

// A1) https://staging.shop.com/api/users/42/orders
// A2) same? true
//     page.goto -> https://staging.shop.com/products/42

// Query string (?key=value) bhi isi tarah
const search = "red shoes";
const page2 = 3;
console.log("A3)", `${baseURL}/search?q=${search}&page=${page2}`);
// ⚠️ "red shoes" mein space hai -> URL mein space theek nahi.
//    encodeURIComponent space ko %20 bana deta hai (sirf naam yaad rakho)
console.log("A4)", `${baseURL}/search?q=${encodeURIComponent(search)}&page=${page2}`);

// A3) https://staging.shop.com/search?q=red shoes&page=3
// A4) https://staging.shop.com/search?q=red%20shoes&page=3

// ---------- Part B: selector banana ----------
const testId = "login-btn";
// LONG: andar " lagana ho toh \" (escape) likhna padta hai -> padhna mushkil
const selLong = "[data-testid=\"" + testId + "\"]";
// SHORT: backtick ke andar " aur ' dono seedha likh sakte ho
const selShort = `[data-testid="${testId}"]`;
console.log("B1)", selLong);
console.log("B2) same?", selLong === selShort);
page.locator(selShort);

// B1) [data-testid="login-btn"]
// B2) same? true

// Table ki 3rd row (number badalta rahe)
for (let row = 1; row <= 3; row++) {
  page.locator(`#orders tr:nth-child(${row}) td.status`);
}

    // page.locator -> [data-testid="login-btn"]
    // page.locator -> #orders tr:nth-child(1) td.status
    // page.locator -> #orders tr:nth-child(2) td.status
    // page.locator -> #orders tr:nth-child(3) td.status

// ---------- Part C: helper function jo template return kare ----------
// LONG
function apiUrlLong(path, id) {
  const url = baseURL + "/api/" + path + "/" + id;
  return url;
}
// SHORT: arrow + template (return apne aap)
const apiUrl = (path, id) => `${baseURL}/api/${path}/${id}`;
console.log("C1)", apiUrlLong("users", 7));
console.log("C2)", apiUrl("users", 7));
console.log("C3)", apiUrl("orders", 1001));

// C1) https://staging.shop.com/api/users/7
// C2) https://staging.shop.com/api/users/7
// C3) https://staging.shop.com/api/orders/1001

// ---------- Part D: log / report message (array se) ----------
const results = [
  { name: "login", status: "pass", ms: 1200 },
  { name: "cart", status: "fail", ms: 3400 },
  { name: "search", status: "pass", ms: 900 },
];

// LONG: for..of + += se lines jodo
let reportLong = "";
for (const r of results) {
  reportLong += r.name + " -> " + r.status.toUpperCase() + " (" + r.ms + "ms)\n";
}
console.log("D1)");
console.log(reportLong);

// SHORT: map (har item -> ek line) + join("\n") (lines ko jodo)
const reportShort = results
  .map((r) => `${r.name} -> ${r.status.toUpperCase()} (${r.ms}ms)`)
  .join("\n");
console.log("D2)");
console.log(reportShort);

// login -> PASS (1200ms)
// cart -> FAIL (3400ms)
// search -> PASS (900ms)

// Destructuring + template (Step 4 + Step 7)
const lines = results.map(({ name, status }) => `${status === "pass" ? "✅" : "❌"} ${name}`);
console.log("D3)", lines);

// [ '✅ login', '❌ cart', '✅ search' ]

// ---------- Part E: tagged template (SIRF NAAM yaad rakho) ----------
// Backtick se pehle function ka naam -> woh function string ke tukde aur values alag-alag paata hai
function tag(strings, ...values) {      // ...values = Step 6 ka REST!
  console.log("    strings =", strings);
  console.log("    values  =", values);
  return "tagged!";
}
console.log("E1)", tag`User ${userId} opened ${testId}`);
// Playwright test likhte waqt iski zaroorat nahi padti. Bas pehchaan lena ki yeh kya hai.

// strings = [ 'User ', ' opened ', '' ]
// values  = [ 42, 'login-btn' ]