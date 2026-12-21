// Lesson 1.11 - Step 10 DEMO: shallow copy (sirf padho + run karo)

const defaultUser = { name: "QA Bot", role: "viewer", active: true };

// ---------- Part 1: spread se copy → NAYA object ----------
const copy = { ...defaultUser };       // ... = saari keys nikaal ke naye { } mein daal do
copy.role = "admin";
console.log("1) defaultUser =", defaultUser);   // original safe
console.log("2) copy        =", copy);
console.log("3) copy === defaultUser :", copy === defaultUser);

// 1) defaultUser = { name: 'QA Bot', role: 'viewer', active: true }
// 2) copy        = { name: 'QA Bot', role: 'admin', active: true }
// 3) copy === defaultUser : false

// ---------- Part 2: defaults override karna (data factory ka idea) ----------
const admin = { ...defaultUser, role: "admin" };              // baad wali key jeet-ti hai
const wrongOrder = { role: "admin", ...defaultUser };         // ⚠️ spread baad mein → viewer wapas
const withEmail = { ...defaultUser, email: "qa@test.com" };   // nayi key bhi jod sakte ho
console.log("4) admin      =", admin);
console.log("5) wrongOrder =", wrongOrder);
console.log("6) withEmail  =", withEmail);

// 4) admin      = { name: 'QA Bot', role: 'admin', active: true }
// 5) wrongOrder = { role: 'viewer', name: 'QA Bot', active: true }
// 6) withEmail  = { name: 'QA Bot', role: 'viewer', active: true, email: 'qa@test.com' }

function createUser(overrides) {
  return { ...defaultUser, ...overrides };   // defaults + jo test ko alag chahiye
}
console.log("7)", createUser({ role: "editor" }));
console.log("8)", createUser({ name: "Ravi", active: false }));
console.log("9) defaultUser ab bhi =", defaultUser);

// 7) { name: 'QA Bot', role: 'editor', active: true }
// 8) { name: 'Ravi', role: 'viewer', active: false }
// 9) defaultUser ab bhi = { name: 'QA Bot', role: 'viewer', active: true }


// ---------- Part 3: Object.assign → same kaam, purana tareeka ----------
const assigned = Object.assign({}, defaultUser, { role: "admin" });   // {} = naya target
console.log("10) assigned =", assigned);
// ⚠️ pehla argument (target) BADALTA hai:
const settings = { headless: true };
Object.assign(settings, { headless: false });
console.log("11) settings =", settings);   // original hi badal gaya

// 10) assigned = { name: 'QA Bot', role: 'admin', active: true }
// 11) settings = { headless: false }

// ---------- Part 4: ⚠️ NESTED trap: andar ka object SHARED rehta hai ----------
const defaultConfig = { browser: "chromium", viewport: { width: 1280, height: 720 } };
const mobileConfig = { ...defaultConfig };
mobileConfig.browser = "webkit";          // upar ki key → sirf copy badli
mobileConfig.viewport.width = 375;        // andar ka object → ⚠️ SHARED
console.log("12) defaultConfig =", defaultConfig);
console.log("13) mobileConfig  =", mobileConfig);
console.log("14) mobileConfig === defaultConfig                   :", mobileConfig === defaultConfig);
console.log("15) mobileConfig.viewport === defaultConfig.viewport :", mobileConfig.viewport === defaultConfig.viewport);


// 12) defaultConfig = { browser: 'chromium', viewport: { width: 375, height: 720 } }
// 13) mobileConfig  = { browser: 'webkit', viewport: { width: 375, height: 720 } }
// 14) mobileConfig === defaultConfig                   : false
// 15) mobileConfig.viewport === defaultConfig.viewport : true