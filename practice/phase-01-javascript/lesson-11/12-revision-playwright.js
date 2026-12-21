// Lesson 1.11 - REVISION (Playwright examples): poora objects lesson ek file mein
// Playwright abhi install nahi hai, toh page/response ko NAKLI (fake) objects se dikhaya hai.
const { isDeepStrictEqual } = require("node:util");   // toEqual jaisa (deep equal)

// ===== 1) Config object + bracket (env) + nested + ?. ?? =====
const config = {
  dev: { baseURL: "https://dev.myapp.com", timeout: 10000 },
  staging: { baseURL: "https://staging.myapp.com", timeout: 30000 },
};
const env = process.env.ENV ?? "dev";
console.log("1a) env =", env, "| baseURL =", config[env].baseURL);
// 1a) env = dev | baseURL = https://dev.myapp.com
console.log("1b) qa timeout =", config.qa?.timeout ?? 15000);
// 1b) qa timeout = 15000

// config[env] → bracket, kyunki key ka naam variable mein hai. config.env likhte toh "env" naam ki key dhoondhta → undefined.
// config.qa?.timeout ?? 15000 → qa env nahi hai → ?. ne crash roka → ?? ne default diya.

// 🎭 Framework mein: playwright.config.js → use: { baseURL: config[process.env.ENV ?? "dev"].baseURL }. 
// Ek hi suite dev/staging/prod pe chalti hai.

// ===== 2) Test users: array of objects + find + ?. ?? =====
const testUsers = [
  { role: "admin", email: "admin@test.com", password: "Admin@1" },
  { role: "viewer", email: "viewer@test.com", password: "View@1" },
];
const admin = testUsers.find((u) => u.role === "admin"); // { role: "admin",  email: "admin@test.com",  password: "Admin@1" }
console.log("2a) admin email =", admin.email);
console.log("2b) manager =", testUsers.find((u) => u.role === "manager")?.email ?? "no-user");
// 2a) admin email = admin@test.com
// 2b) manager = no-user

// find → pehla matching object (array nahi), ya undefined.
// Na mile toh .email → TypeError, isliye ?. + ??.

// 🎭 Framework mein: testData/users.json → const admin = users.find(...) → await page.fill("#email", admin.email).

// ===== 3) Headers: "-" wali key, add / update / delete, hasOwn =====
const headers = { "Content-Type": "application/json" };
headers.Authorization = "Bearer abc";          // add { "Content-Type": 'application/json', Authorization: 'Bearer abc' }
headers["Content-Type"] = "text/plain";        // update { "Content-Type": 'text/plain', Authorization: 'Bearer abc' }
delete headers.Authorization;                  // delete { "Content-Type": 'text/plain' }

console.log("3a) headers =", headers);
const responseBody = { id: 7, name: "Asha", password: undefined };
console.log("3b) password leak? =", Object.hasOwn(responseBody, "password"));

// 3a) headers = { 'Content-Type': 'text/plain' }
// 3b) password leak? = true

// - wali key → hamesha headers["Content-Type"]. (headers.Content-Type → minus samjhega → ReferenceError.)
// obj.key = value → key nahi hai toh add, hai toh update. delete obj.key → hatao.
// Value undefined hai, phir bhi key hai → hasOwn → true. Security check ke liye hasOwn use karo, !== undefined nahi.

//🎭 Framework mein: request.post(url, { headers: { "Content-Type": "application/json", Authorization: \Bearer ${token}` } })aurexpect(Object.hasOwn(body, "password")).toBe(false)`.

// ===== 4) Shorthand: payload, page object method, computed key =====
function buildLoginPayload(email, password) {
  return { email, password };                  // property shorthand
}
const fakePage = {
  goto(url) { return "page.goto(" + url + ")"; }
};
const loginPage = {
  url: "/login",
  open(page) { return page.goto(this.url); },  // method shorthand + this
};

const sortField = "price";
console.log("4a) payload =", buildLoginPayload(admin.email, admin.password)); // { email: 'admin@test.com', password: 'Admin@1' }
console.log("4b)", loginPage.open(fakePage)); // 4b) page.goto(/login)
console.log("4c) query =", { [sortField]: "asc", page: 1 });   // computed key
// 4a) payload = { email: 'admin@test.com', password: 'Admin@1' }
// 4b) page.goto(/login)
// 4c) query = { price: 'asc', page: 1 }

// { email, password } = { email: email, password: password }.
// open(page) { ... } = method. loginPage.open(...) → this = loginPage → this.url = "/login".
// { [sortField]: "asc" } → key = variable ki value (price).

// 🎭 Framework mein: request.post("/api/login", { data: { email, password } }), Page Object Model (loginPage.open(), loginPage.login(user)), aur API filter/sort params.

// ===== 5) Object.entries: har expected header verify karo =====
const fakeResponse = {
  headers() { return { "content-type": "application/json", server: "nginx" }; },
};
const expectedHeaders = { "content-type": "application/json", server: "apache" };

for (const [name, value] of Object.entries(expectedHeaders)) { // [ [], [] ]
  const actual = fakeResponse.headers()[name];
  console.log("5)", name, "| expected:", value, "| actual:", actual, "|", actual === value ? "PASS" : "FAIL");
}
// 5) content-type | expected: application/json | actual: application/json | PASS
// 5) server | expected: apache | actual: nginx | FAIL

console.log("5b) body fields =", Object.keys(responseBody).length);
// 5b) body fields = 3

// Object.entries → [key, value] jodiyan → for..of mein dono naam ek saath.
// fakeResponse.headers()[name] → pehle method call (object mila), phir [name] se value.
// Object ki ginti → Object.keys(obj).length (obj.length → undefined).

// 🎭 Framework mein: expect(response.headers()[name]).toBe(value) loop mein, aur expect(Object.keys(body)).toHaveLength(3).

// ===== 6) Reference: shared test data mutate → flaky =====
const sharedUser = { name: "QA Bot", role: "viewer" };

function makeAdmin(u) {
  u.role = "admin"; 
  return u;
}          // ⚠️ mutation
makeAdmin(sharedUser);                                           // "test A"
console.log("6a) test B sees role =", sharedUser.role, "→", sharedUser.role === "viewer" ? "PASS" : "FAIL");

// 6a) test B sees role = admin → FAIL

// Object function mein bheja → function ko address mila → u.role = ... ne original badla.
// Test A ne data kharab kiya, aur fail test B hua → flaky (order pe depend).

// 🎭 Framework mein: shared testData / fixture object ko kabhi seedha mutate mat karo. Pehle copy banao (sections 8, 9).

// ===== 7) toBe vs toEqual (=== vs deep equal) =====
const apiUser = { id: 1, role: "admin" };

const expectedUser = { role: "admin", id: 1 };

console.log("7a) toBe    (===)       :", apiUser === expectedUser); 
console.log("7b) toEqual (deep equal):", isDeepStrictEqual(apiUser, expectedUser)); 
// 7a) toBe    (===)       : false
// 7b) toEqual (deep equal): true

const pagePrices = [300, 100, 200];
console.log("7c) sorted? :", pagePrices.join() === pagePrices.toSorted((x, y) => x - y).join());

//7c) sorted? : false

//🎭 Framework mein: expect(response.status()).toBe(200) (primitive) · expect(body).toEqual({...}) (object) · expect(prices).toEqual(prices.toSorted(...)) (sorted column).

// ===== 8) Data factory: spread + override =====
const defaultUser = Object.freeze({ name: "QA Bot", role: "viewer", active: true });

function createUser(overrides) { return { ...defaultUser, ...overrides }; }

console.log("8a)", createUser({ role: "admin" })); 
// 8a) { name: 'QA Bot', role: 'admin', active: true }
console.log("8b) defaultUser =", defaultUser);
// 8b) defaultUser = { name: 'QA Bot', role: 'viewer', active: true }

// { ...defaults, ...overrides } → har call pe naya object, override baad mein likho (baad wali key jeet-ti hai).
// defaultUser kabhi nahi badla (upar se freeze bhi hai).

// 🎭 Framework mein: factories/userFactory.js → createUser({ role: "admin" }), createPayload({ userId: 2 }). Config mein use: { ...devices["iPhone 13"], locale: "hi-IN" }.

// ===== 9) Nested config: shallow trap → structuredClone =====
const baseUse = { browserName: "chromium", viewport: { width: 1280, height: 720 } };

const shallowMobile = { ...baseUse };
shallowMobile.viewport.width = 375;                         // ⚠️ shared viewport

console.log("9a) baseUse width after shallow =", baseUse.viewport.width);
//9a) baseUse width after shallow = 375

baseUse.viewport.width = 1280;                              // wapas theek kiya
const deepMobile = structuredClone(baseUse);
deepMobile.viewport.width = 375;

console.log("9b) baseUse width after deep    =", baseUse.viewport.width); 
//9b) baseUse width after deep    = 

// Spread = shallow: andar ka viewport shared → original bhi 375 ❌.
// structuredClone = deep: har level naya → original 1280 ✅. (Functions copy nahi kar sakta → DataCloneError, isliye page objects pe nahi.)

// 🎭 Framework mein: fixture data har test mein structuredClone(sharedFixture) → tests independent. Nested viewport / extraHTTPHeaders badalne se pehle deep copy.

// ===== 10) Object.freeze (shallow) =====
const TIMEOUTS = Object.freeze({ action: 5000, nav: { load: 30000 } });
TIMEOUTS.action = 1;          // ignore
TIMEOUTS.nav.load = 1;        // ⚠️ nested khula
console.log("10)", TIMEOUTS);

// 10) { action: 5000, nav: { load: 1 } }

// Pehli level lock → action badlav chupchaap ignore.
// Nested nav lock nahi hua → load badal gaya.

// 🎭 Framework mein: constants/timeouts.js → export const TIMEOUTS = Object.freeze({...}), taaki koi test galti se global constant na badle.