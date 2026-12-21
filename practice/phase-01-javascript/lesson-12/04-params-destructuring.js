// Lesson 1.12 - Step 4 TASK: Destructuring in function parameters + Playwright ({ page }) pattern
// Run: node 04-params-destructuring.js
//
// Har part ka tareeka:
//   1) "Pehle yeh batao" ka answer likho (khaali mat chhodna)
//   2) Guess likho (run karne se PEHLE)
//   3) File run karo, Actual EXACT copy karo (khaali nahi)
//   4) ✅ ya ❌ lagao
//   5) Why apne shabdon mein (value ke saath)

// =====================================================================
// (a) ⚠️ Params mein destructuring + default
// =====================================================================
function openPage({ url, timeout = 30000 }) {
  return `${url} in ${timeout}ms`;
}
console.log("a)", openPage({ url: "/login", retries: 2 }), "|", openPage({ url: "/cart", timeout: 0 }));

// Pehle yeh batao:
//   pehli call mein `retries: 2` bheja. Function ne usse kya kiya?
//   Answer: destructuring sirf padhta aur nikaalta hai. 
//  Woh object mein kabhi kuch add ya change nahi karta.
//  Jo key aapne { } mein nahi likhi, woh ignore ho jaati hai.

//   doosri call mein `timeout: 0` bheja. Default lagega ya nahi?
//   Answer: default nhi lagega kuki timeout 0 hai undefined nhi
// Guess: a) /login in 30000ms | /cart in 0ms
// Actual: a) /login in 30000ms | /cart in 0ms
// ✅/❌:✅

// =====================================================================
// (b) Position wale params ka khatra
// =====================================================================
function createOrder(product, qty, coupon) {
  return `${product} x${qty} (coupon: ${coupon})`;
}
console.log("b)", createOrder("Laptop", "SAVE10", 2));

// Pehle yeh batao: `qty` parameter ko kaunsi value mili?
// Answer: SAVE10
// Guess: b) Laptop xSAVE10 (coupon: 2)
// Actual: b) Laptop xSAVE10 (coupon: 2)
// ✅/❌:✅
// Why: (error kyun nahi aaya? aur test mein yeh bug khatarnaak kyun hai?)
// JavaScript automatically check nahi karta ki qty mein number hi aana chahiye. 
// JavaScript ne bas values assign kar di aur string bana di. ye iss liye khatarnaak hai 
// kuki coupon me qty jaa rahi hai and qty me coupon code and koivalidate nhi kar raha

// =====================================================================
// (c) Khud likho: data factory
// =====================================================================
// Kaam: `buildTestUser` naam ka function likho (function ya arrow, koi bhi).
//   - EK hi parameter ho, jo object ho, aur wahin destructure ho
//   - defaults: name = "guest", role = "viewer", country = "IN"
//   - kuch na bheja ho (buildTestUser()) tab bhi crash NAHI hona chahiye
//   - return: { name, role, country }  (1.11 shorthand)
// YOUR CODE:

function buildTestUser({ name = "guest", role = "viewer", country = "IN" } = {}) {
  return { name, role, country };
};

// Function likhne ke baad neeche ki 3 lines ka `//` hata do:
console.log("c1)", buildTestUser({ name: "Asha", role: "admin" }));
console.log("c2)", buildTestUser({ country: "US" }));
console.log("c3)", buildTestUser());

// Pehle yeh batao: c3 mein crash se bachne ke liye kya lagaoge, aur kahan?
// Answer: = {} lagayenge agar destructure object undefined ho to empty object
// Guess:
// c1) { name: 'Asha', role: 'admin', country: 'IN' }
// c2) { name: 'guest', role: 'viewer', country: 'US' }
// c3) { name: 'guest', role: 'viewer', country: 'IN' }
// Actual:
// c1) { name: 'Asha', role: 'admin', country: 'IN' }
// c2) { name: 'guest', role: 'viewer', country: 'US' }
// c3) { name: 'guest', role: 'viewer', country: 'IN' }
// ✅/❌:✅/
// Check: kya c1 mein role "admin" aaya (default nahi)?
// yes c1 me role "admin" aaya


// =====================================================================
// (d) Khud likho: array callbacks mein destructuring
// =====================================================================
const orders = [
  { id: 1, status: "paid", amount: 500 },
  { id: 2, status: "failed", amount: 300 },
  { id: 3, status: "paid", amount: 200 },
];

// Kaam: `const paidIds = ...` likho jo SIRF "paid" orders ki id ka array de.
//   - filter + map dono use karo
//   - dono callbacks mein destructuring: filter mein ({ status }), map mein ({ id })
//   - `o.status` / `o.id` mat likhna
// YOUR CODE:
const paidIds = orders.filter(({ status }) => status === "paid").map(({ id }) => id);;

// Code ke baad `//` hatao:
console.log("d)", paidIds);

// Pehle yeh batao: filter ke baad kitne orders bachenge, aur map unme se kya nikaalega?
// Answer: filter ke baad 2 orders bachenge, aur map unme se id nikaalega
// Guess: d) [ 1, 3 ]
// Actual:d) [ 1, 3 ]
// ✅/❌:✅


// =====================================================================
// (e) Fake Playwright test
// =====================================================================
const fakePage = {
  goto(url) { console.log("   page.goto ->", url); },
};
const fakeRequest = {
  get(url) { console.log("   request.get ->", url); return { status: 201, ok: true }; },
};

function test(title, callback) {
  const fixtures = { page: fakePage, request: fakeRequest, baseURL: "https://qa.app.com" };
  console.log(`e) ▶ ${title}`);
  callback(fixtures);
}


// (e1) Output guess karo:
test("create user API", ({ request }) => {
  const { status, ok } = request.get("/api/users");
  console.log("   result:", status, ok);
});

// Pehle yeh batao: is test ne fixtures object se kaunsi key nikaali? aur `request.get` ne kya return kiya?
// Answer:is test ne fixtures object se request key nikaali aur `request.get` ne object return kiya

// Guess: e) ▶ create user API ->    request.get -> /api/users ->   result: 201 true
// Actual:
// e) ▶ create user API
//    request.get -> /api/users
//    result: 201 true
// ✅/❌:✅

// (e2) Khud likho: ek naya test "cart page opens"
//   - callback mein SIRF `page` aur `baseURL` nikaalo (destructuring se)
//   - page.goto se `https://qa.app.com/cart` kholo (baseURL + "/cart", template literal se)
//   - URL ko seedha hard-code mat karna
// YOUR CODE:
test("cart page opens", ({ page, baseURL }) => {
  page.goto(`${baseURL}/cart`);
});

// Guess:
//e) ▶ cart page opens
//  page.goto -> https://qa.app.com/cart
// Actual:
// e) ▶ cart page opens
//    page.goto -> https://qa.app.com/cart
// ✅/❌:✅


// =====================================================================
// (f) ⚠️ TRAP (sabse neeche, kyunki crash karega)
// =====================================================================
test("health check", ({ request }) => {
  const { status } = request.get("/api/health");
  console.log("   health:", status);
});
// (f1) Pehle run karo, crash dekho.
// Pehle yeh batao: `Request` ki value kya hogi, aur kyun?
// Answer: undefined kuki Request naam ki koikey nhi hai fixture me
// Guess (error ka naam + poora message): TypeError: Cannot read properties of undefined (reading 'get')
// Actual (error ka naam + poora message): TypeError: Cannot read properties of undefined (reading 'get')
// ✅/❌:✅ 
// Why: undefined kuki Request naam ki koikey nhi hai fixture me and undefined.get me error aa gaya

// (f2) Ab FIX karo: sirf callback ke parameter wali jagah badlo (in place), taaki `health: 201` print ho.
//   - test ka naam, `fixtures` object, ya `test` function mat badlo
// Fix Actual:   health: 201
// ✅/❌: ✅