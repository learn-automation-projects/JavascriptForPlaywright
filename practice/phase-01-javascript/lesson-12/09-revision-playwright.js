// Lesson 1.12 - REVISION (Playwright examples): poora lesson ek file mein
// Run: node 09-revision-playwright.js
// Playwright abhi install nahi hai, toh page / request / response ko NAKLI (fake) objects se dikhaya hai.

// Fake page: sirf print karta hai ki kaunsi string kahan gayi
const fakePage = {
  goto(url) { console.log("    page.goto ->", url); },
  click(selector) { console.log("    page.click ->", selector); },
  fill(selector, value) { console.log("    page.fill ->", selector, "=", value); },
  isVisible(selector) { return selector !== "#ads"; },
};

// ===== 1) Config se values nikaalna: object + nested destructuring + default (Step 1-2) =====
const config = {
  retries: 2,
  use: { baseURL: "https://staging.shop.com", headless: true },
};

// LONG
const retriesLong = config.retries;
const baseURLLong = config.use.baseURL;
// SHORT
const { retries, use: { baseURL, viewport = { width: 1280, height: 720 } } = {} } = config;
console.log("1a)", retries, "|", baseURL, "|", viewport);
console.log("1b) same?", retriesLong === retries && baseURLLong === baseURL);

// 1a) 2 | https://staging.shop.com | { width: 1280, height: 720 }
// 1b) same? true

// `use` sirf RAASTA hai (variable nahi bana). viewport config mein nahi tha -> default laga.
// `= {}` -> agar config mein `use` hi na ho toh crash nahi.

// 🎭 Framework mein: playwright.config.js se baseURL / retries padhna, aur helpers mein options nikaalna.

// ===== 2) Fixtures: params destructuring (Step 4) =====
// Nakli test(): Playwright ki tarah fixtures ka object banake callback ko deta hai
function test(title, callback) {
  console.log(`2) TEST: ${title}`);
  const fixtures = { page: fakePage, baseURL, browserName: "chromium" };
  callback(fixtures);
}

test("login page khulta hai", ({ page, baseURL }) => {
  page.goto(`${baseURL}/login`);
});

// 2) TEST: login page khulta hai
//     page.goto -> https://staging.shop.com/login

// `({ page, baseURL })` = fixtures object se sirf yeh 2 keys nikaalo. browserName chahiye nahi toh likha nahi.
// ⚠️ Naam galat (jaise { pagee }) -> undefined -> pagee.goto pe TypeError.

// 🎭 Framework mein: test("...", async ({ page, request }) => { ... }) -> HAR test isi tarah shuru hota hai.

// ===== 3) API response padhna: nested + array destructuring (Step 2-3) =====
const response = {
  status: 201,
  body: { id: 501, user: { name: "Asha", role: "admin" } },
};
const { status, body: { id, user: { name } } } = response;
console.log("3a)", status, "|", id, "|", name);

// Helper jo [status, body] lautaye -> array destructuring
const fakeGet = (path) => [200, { path, items: 3 }];
const [code, data] = fakeGet("/api/cart");
console.log("3b)", code, "|", data);

// 3a) 201 | 501 | Asha
// 3b) 200 | { path: '/api/cart', items: 3 }

// 🎭 Framework mein: const body = await response.json(); const { id, user: { name } } = body; expect(name).toBe("Asha").

// ===== 4) Spread: config override + headers + data factory (Step 5) =====
const desktop = { browserName: "chromium", viewport: { width: 1280, height: 720 } };
const mobile = { ...desktop, viewport: { ...desktop.viewport, width: 375 } };
console.log("4a)", mobile, "| desktop safe?", desktop.viewport.width);

const baseHeaders = { "Content-Type": "application/json" };
const token = "tkn-123";
const authHeaders = { ...baseHeaders, Authorization: `Bearer ${token}` };
console.log("4b)", authHeaders);

const defaultUser = { name: "guest", role: "viewer", active: true };
const buildUser = (overrides = {}) => ({ ...defaultUser, ...overrides });
console.log("4c)", buildUser({ role: "admin" }), "|", buildUser());

// 4a) { browserName: 'chromium', viewport: { width: 375, height: 720 } } | desktop safe? 1280
// 4b) { 'Content-Type': 'application/json', Authorization: 'Bearer tkn-123' }
// 4c) { name: 'guest', role: 'admin', active: true } | { name: 'guest', role: 'viewer', active: true }

// Andar wala `...desktop.viewport` na lagao toh height gayab. Baad wali key jeet-ti hai.

// 🎭 Framework mein: playwright.config.js -> projects: [{ use: { ...devices["Desktop Chrome"] } }],
//    API headers merge, aur test data factory (buildUser({ role: "admin" })).

// ===== 5) Rest: secrets hatao + "kitne bhi selectors" (Step 6) =====
const apiUser = { id: 7, email: "qa@test.com", password: "P@ss123", token: "tkn-999" };
const { password, token: secretToken, ...safeToLog } = apiUser;
console.log("5a)", safeToLog, "| original safe?", apiUser.password);

function checkAllVisible(page, ...selectors) {
  const hidden = selectors.filter((s) => !page.isVisible(s));
  return hidden.length === 0 ? "ALL VISIBLE" : `HIDDEN: ${hidden.join(", ")}`;
}
console.log("5b)", checkAllVisible(fakePage, "#email", "#password"), "|", checkAllVisible(fakePage, "#email", "#ads"));

// 5a) { id: 7, email: 'qa@test.com' } | original safe? P@ss123
// 5b) ALL VISIBLE | HIDDEN: #ads

// `token: secretToken` -> rename, kyunki upar `token` naam pehle se hai.
// Rest hamesha "lene wali jagah" (= ke left / function definition) mein. Khaali ho toh [] / {}.

// 🎭 Framework mein: report / console mein user ka data log karne se pehle password hatana,
//    aur helper functions jo kitne bhi locators le sakein.

// ===== 6) Template literals: URL + selector + report (Step 7) =====
const productUrl = (category, pid) => `${baseURL}/shop/${category}/item/${pid}`;
fakePage.goto(productUrl("shoes", 55));

const rowSelector = (n) => `[data-testid="row-${n}"]`;
fakePage.click(rowSelector(2));

const results = [
  { title: "login", ok: true, ms: 800 },
  { title: "payment", ok: false, ms: 5200 },
];
const report = results.map(({ title, ok, ms }) => `${ok ? "✅" : "❌"} ${title} (${ms}ms)`).join("\n");
console.log("6)");
console.log(report);

//     page.goto -> https://staging.shop.com/shop/shoes/item/55
//     page.click -> [data-testid="row-2"]
// 6)
// ✅ login (800ms)
// ❌ payment (5200ms)

// ⚠️ ${ } sirf backtick mein chalta hai. Object ko ${ } mein daalo toh [object Object] -> JSON.stringify.

// 🎭 Framework mein: page.goto(`/orders/${orderId}`), page.locator(`[data-testid="${id}"]`),
//    aur custom report / log messages.

// ===== 7) ES6+ tools: text check, ID, price, test data (Step 8) =====
const currentUrl = "https://staging.shop.com/Cart?step=2";
console.log("7a) cart page?", currentUrl.toLowerCase().includes("/cart"));

const caseIds = [5, 42].map((n) => `TC-${String(n).padStart(3, "0")}`);
console.log("7b)", caseIds);

const priceText = "  Rs.2,49,999  ";
const price = Number(priceText.trim().replace("Rs.", "").replaceAll(",", ""));
console.log("7c)", price, "| typeof:", typeof price, "| invalid?", Number.isNaN(price));

const emails = Array.from({ length: 3 }, (_, i) => `user${i + 1}@test.com`);
const allProducts = [["shoes", "bags"], ["watch"]].flat();
console.log("7d)", emails, "|", allProducts);

const timeout = 30_000;
console.log("7e) timeout =", timeout, "| backoff:", [0, 1, 2].map((a) => 100 * 2 ** a));

// 7a) cart page? true
// 7b) [ 'TC-005', 'TC-042' ]
// 7c) 249999 | typeof: number | invalid? false
// 7d) [ 'user1@test.com', 'user2@test.com', 'user3@test.com' ] | [ 'shoes', 'bags', 'watch' ]
// 7e) timeout = 30000 | backoff: [ 100, 200, 400 ]

// 🎭 Framework mein: expect(page).toHaveURL(/cart/i) jaisa URL check, test case IDs,
//    page se price padh ke number banana, test data banana, timeout: 30_000 config mein.

// =====================================================================
// SUMMARY
// =====================================================================
// Cheez                          Pehchaan                        Playwright mein kahan
// Object destructuring           const { a, b } = obj            config / response se values
// Nested + default               { use: { x = 1 } = {} }         playwright.config.js options
// Array destructuring            const [s, body] = fn()          helper jo 2 cheezein lautaye
// Params destructuring           ({ page, request }) =>          HAR test ka callback (fixtures)
// Spread (dena)                  { ...a, key: val } / [...a]     config override, headers, data factory
// Rest (lena)                    { pw, ...rest } / (...args)     secrets hatana, kitne bhi selectors
// Template literal               `${baseURL}/x/${id}`            URL, selector, log message
// String methods                 includes / padStart / trim      URL check, IDs, text saaf karna
// Number tools                   Number.isNaN / ** / 30_000      price check, backoff, timeout
// Array tools                    Array.from / flat               test data, pages ka data jodna
