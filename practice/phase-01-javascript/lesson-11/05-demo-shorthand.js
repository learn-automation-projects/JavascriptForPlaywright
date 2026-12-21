// Lesson 1.11 - Step 5 DEMO: shorthand (sirf padho + run karo)

// ---------- 1) Property shorthand ----------
const email = "qa@test.com";
const password = "Pass@123";

const longWay = { email: email, password: password };   // key: variable (same naam)
const shortWay = { email, password };                   // shorthand: sirf naam likho
console.log("1)", longWay);
console.log("2)", shortWay);

// Function se payload banana (real use)
function buildLoginPayload(email, password) {
  return { email, password, rememberMe: true };   // shorthand + normal key mix
}
console.log("3)", buildLoginPayload("admin@test.com", "Admin@1"));

// ---------- 2) Method shorthand ----------
const loginPage = {
  url: "/login",
  // purana tareeka:  open: function () { ... }
  open() {
    return "Opening " + this.url;   // 1.9: dot ke left wala object = this
  },
};
console.log("4)", loginPage.open());
console.log("5)", loginPage.open);   // () nahi lagaya → function khud, call nahi hua

// ---------- 3) Computed key: [variable]: value ----------
const field = "role";
const wrong = { field: "admin" };     // key ka naam literally "field"
const right = { [field]: "admin" };   // [ ] → variable ki VALUE key bani → "role"
console.log("6)", wrong);
console.log("7)", right);

// Real use: form field ka naam bahar se aaye
function buildFieldUpdate(fieldName, value) {
  return { [fieldName]: value, updatedBy: "qa-bot" };
}
console.log("8)", buildFieldUpdate("phone", "9999999999"));
console.log("9)", buildFieldUpdate("city", "Pune"));


// 1) { email: 'qa@test.com', password: 'Pass@123' }
// 2) { email: 'qa@test.com', password: 'Pass@123' }
// 3) { email: 'admin@test.com', password: 'Admin@1', rememberMe: true }
// 4) Opening /login
// 5) [Function: open]
// 6) { field: 'admin' }
// 7) { role: 'admin' }
// 8) { phone: '9999999999', updatedBy: 'qa-bot' }
// 9) { city: 'Pune', updatedBy: 'qa-bot' }

// 1) Property shorthand: { email, password }
// Line	Kya hua
// 1), 2)	Bilkul same output. Jab key ka naam = variable ka naam ho, toh email: email ki jagah sirf email likh do. JS khud samajh leta hai: key "email", value = variable email ki value.
// 3)	Function ke parameters seedhe object mein. Shorthand aur normal key: value ek saath mix ho sakte hain (rememberMe: true).

// ⚠️ Shorthand tabhi chalta hai jab us naam ka variable exist kare. { phone } likha aur phone variable nahi hai → ReferenceError: phone is not defined.

// 2) Method shorthand: open() { }

// Method = object ke andar rakha hua function (1.9 mein this ke saath dekha tha).

// Line	Kya hua
// 4)	open() { ... } = open: function () { ... } ka chhota roop. loginPage.open() → dot ke left loginPage hai, toh this = loginPage → this.url = "/login".
// 5)	() nahi lagaya → function call nahi hua, function khud print hua: [Function: open]. 1.8 wala fn vs fn() yaad hai? Same baat.

// 🎭 Yahi shape aage Page Object Model (Phase 4) mein dikhegi: loginPage.open(), loginPage.login(user). Wahan class use hoga (1.19), par method ka idea yahi hai.

// 3) Computed key: { [field]: value }

// Step 2 mein padhne ke liye obj[field] seekha tha (variable ki value = key). Yeh uska banane wala roop hai.

// Line	  |  Kya hua
// 6)	    |  { field: "admin" } → key ka naam literally "field". Variable ko dekha hi nahi (Step 2 ka user.field wala trap, bas ulta).
// 7)	    |  { [field]: "admin" } → [ ] ka matlab “pehle andar wala calculate karo”. field ki value "role" hai → key bani role.
// 8), 9)	|  Ek hi function, alag field naam → alag key. Key run time pe decide hui.



// Teeno ek nazar mein
// Shorthand	        Lamba roop	                              Kab
// { email }	        { email: email }	                        variable aur key ka naam same
// { open() {} }	    { open: function () {} }	                object ke andar function (method)
// { [field]: v }	    (pehle object banao, phir obj[field] = v)	key ka naam variable mein hai

// Yaad rakhne ki 3 baatein:

// { email } = { email: email }. Variable exist karna chahiye.
// open() {} = method. Call ke liye obj.open(), bina () ke sirf function milta hai.
// { field: v } → key "field". { [field]: v } → key = field ki value.