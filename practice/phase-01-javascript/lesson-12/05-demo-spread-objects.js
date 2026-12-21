// Lesson 1.12 - Step 5B DEMO: Spread `...` with OBJECTS (lamba -> chhota)
// Run: node 05-demo-spread-objects.js

const defaultUser = { name: "guest", role: "viewer", active: true };

// ---------- Part A: object copy ----------
// LONG: for..in loop (1.7) + har key copy
const copyLong = {};
for (const key in defaultUser) { copyLong[key] = defaultUser[key]; }
// MEDIUM: Object.assign (1.11)
const copyAssign = Object.assign({}, defaultUser);
// SHORT: spread
const copyShort = { ...defaultUser };
console.log("A1)", copyLong);
console.log("A2)", copyShort, "| naya object?", copyShort !== defaultUser);

// A1) { name: 'guest', role: 'viewer', active: true }
// A2) { name: 'guest', role: 'viewer', active: true } | naya object? true

// ---------- Part B: copy + override (baad wali key jeet-ti hai) ----------
// LONG: pehle copy, phir badlo
const adminLong = { ...defaultUser };
adminLong.role = "admin";
// SHORT: ek hi line
const adminShort = { ...defaultUser, role: "admin" };
console.log("B1)", adminLong);
console.log("B2)", adminShort);

// B1) { name: 'guest', role: 'admin', active: true }
// B2) { name: 'guest', role: 'admin', active: true }

// ⚠️ Order ulta -> override pehle, defaults baad mein -> role wapas viewer
const wrongOrder = { role: "admin", ...defaultUser };
console.log("B3)", wrongOrder);

// B3) { role: 'viewer', name: 'guest', active: true }

// ---------- Part C: data factory (Step 4 + spread) ----------
// LONG
function buildUserLong(overrides) {
  const user = Object.assign({}, defaultUser);          // 1) defaults copy
  if (overrides !== undefined) {                         // 2) kuch bheja ho toh
    for (const key in overrides) { user[key] = overrides[key]; } // 3) har key override
  }
  return user;
}
// SHORT
const buildUser = (overrides = {}) => ({ ...defaultUser, ...overrides }); 
// => ({ ... }), isme () jarrori hai kuki JavaScript {} ko function body samjhega. 
// Ye object return nahi karega.

console.log("C1)", buildUserLong({ role: "admin" }));
console.log("C2)", buildUser({ role: "admin" }));
console.log("C3)", buildUser({ email: "qa@test.com" })); // NAYI key bhi aa jaati hai
console.log("C4)", buildUser());                         // kuch nahi -> sirf defaults
console.log("C5) defaultUser safe?", defaultUser);       // original nahi badla

// C1) { name: 'guest', role: 'admin', active: true }
// C2) { name: 'guest', role: 'admin', active: true }
// C3) { name: 'guest', role: 'viewer', active: true, email: 'qa@test.com' }
// C4) { name: 'guest', role: 'viewer', active: true }
// C5) defaultUser safe? { name: 'guest', role: 'viewer', active: true }

// ---------- Part D: API headers merge (Playwright jaisa) ----------
const baseHeaders = { "Content-Type": "application/json", Accept: "application/json" };
const token = "abc123";

const authHeaders = { ...baseHeaders, Authorization: `Bearer ${token}` };
console.log("D1)", authHeaders);
console.log("D2) baseHeaders safe?", baseHeaders);

// D1) {
//   'Content-Type': 'application/json',
//   Accept: 'application/json',
//   Authorization: 'Bearer abc123'
// }
// D2) baseHeaders safe? { 'Content-Type': 'application/json', Accept: 'application/json' }

// ---------- Part E: undefined ko object mein spread karna ----------
const extraHeaders = undefined;
const finalHeaders = { ...baseHeaders, ...extraHeaders }; // object mein -> crash NAHI array me crash
console.log("E1)", finalHeaders);

// E1) { 'Content-Type': 'application/json', Accept: 'application/json' }

// Kahan spread kiya             	undefined / null pe
// array [...x]	                  ❌ TypeError: x is not iterable
// object {...x}	                ✅ chupchaap kuch nahi joda

// ---------- Part F: ⚠️ shallow + nested override ----------
const baseUse = { browserName: "chromium", viewport: { width: 1280, height: 720 } };

// Galat: sirf width chahiye thi, poora viewport replace ho gaya -> height gayab
const mobileWrong = { ...baseUse, viewport: { width: 375 } };
console.log("F1)", mobileWrong);

// Sahi: andar wale box ko bhi spread karo
const mobileRight = { ...baseUse, viewport: { ...baseUse.viewport, width: 375 } };
console.log("F2)", mobileRight);
console.log("F3) baseUse safe?", baseUse.viewport);

// F1) { browserName: 'chromium', viewport: { width: 375 } }
// F2) { browserName: 'chromium', viewport: { width: 375, height: 720 } }
// F3) baseUse safe? { width: 1280, height: 720 }


// ✅ Pehle seekh chuke the (review)
// Cheez	                                                                  Kahan seekha
// [...a, ...b] array jodna	                                                1.10
// [...arr] copy, naya array	                                              1.10
// { ...obj } copy, aur { ...a, role: "admin" } override	                  1.11
// Order ka trap: { role: "admin", ...a } → viewer wapas	                  1.11
// Data factory (o) => ({ ...defaults, ...o })	                            1.11
// Shallow: nested objects shared rehte hain	                              1.11
// for..in copy / Object.assign (lamba roop)	                              1.7 / 1.11