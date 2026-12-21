// Lesson 1.11 - Step 10 DOUBT DEMO: spread (naya) vs Object.assign (purana) - same kaam?
 
// new object ya array create karna copy karke -> 2 ways old and new

// old> Object.assign({}, defaultUser);
// const viaAssign = Object.assign({}, defaultUser, { role: "admin" }); // purana tareeka (2015 se)

// new using spread ...
// ... (spread operator) array ko khol kar uske elements ko alag-alag arguments ki tarah kar deta hai.
// const loadTimes = [1200, 3400, 900];
// ...loadTimes -> 1200, 3400, 900
// const config = {
//   browser: "chromium",
//   headless: true,
//   timeout: 30000
// };
// ...config -> browser: "chromium", headless: true

const defaultUser = { name: "QA Bot", role: "viewer" };

const viaSpread = { ...defaultUser, role: "admin" };              // naya tareeka (2018 se)
const viaAssign = Object.assign({}, defaultUser, { role: "admin" }); // purana tareeka (2015 se)

console.log("1) viaSpread =", viaSpread);
console.log("2) viaAssign =", viaAssign);
console.log("3) defaultUser =", defaultUser);   // dono ne original nahi chheda

// Farq sirf tab aata hai jab assign ko pehla argument {} NAHI diya:
const target = { name: "Old" };
const returned = Object.assign(target, { role: "admin" });
console.log("4) target   =", target);              // target hi badal gaya
console.log("5) returned === target :", returned === target); // naya object nahi bana

// 1) viaSpread = { name: 'QA Bot', role: 'admin' }
// 2) viaAssign = { name: 'QA Bot', role: 'admin' }
// 3) defaultUser = { name: 'QA Bot', role: 'viewer' }
// 4) target   = { name: 'Old', role: 'admin' }
// 5) returned === target : true