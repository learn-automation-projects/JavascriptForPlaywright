// Lesson 1.9 - Knowledge Check (5 sawaal + optional Bonus)
// RULE har part ke liye: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Is file mein kuch swap/undo nahi karna. Sirf Q3 mein naya code likhna hai.
// Trap wali lines file ke SABSE NEECHE hain. Unhe sabse aakhir mein uncomment karna.

// ==================== Q1: scope chain ====================
const env = "qa";

function runSuite() {
  const browser = "firefox";
  if (browser === "firefox") {
    let note = "slow browser";
  }
  console.log(`${env} / ${browser}`);
}

runSuite();
// console.log(note); 

// Q1(a) Output (1 line)
//   Guess: qa / firefox
//   Actual: qa / firefox
//   ✅ / ❌ : ✅ 

// Q1(b) env ka trace likho (lookup style: kahan dhoondha → kahan mila → value)
//   Trace: env sabse pahle function me dekha nhi mila to bahar dekha globally wala mil gaya  

// Q1(c) Agar runSuite ke andar, last mein  console.log(note);  likh dein to kya hoga?
//       Error ka naam + message guess karo, aur Why likho.
//       (Check karne ke liye file ke NEECHE wala TRAP 1 sabse aakhir mein uncomment karna.)
//   Guess: ReferenceError: note is not defined
//   Why: kuki let variable hai and voblocked scopped hai only if ke ander access kar sakte hai

// ==================== Q2: shadowing + let bhool gaye ====================
let browserName = "chromium";

function setupA() {
  let browserName = "webkit";
  return browserName;
}

function setupB() {
  browserName = "firefox";
  return browserName;
}

console.log(setupA());          // line 1 // webkit
console.log(browserName);       // line 2 // chromium
console.log(setupB());          // line 3 // firefox
console.log(browserName);       // line 4 ⚠️ // firefox

// Q2(a) Output (4 lines)
//   Guess:
// webkit
// chromium
// firefox
// firefox

//   Actual:
// webkit
// chromium
// firefox
// firefox

//   ✅ / ❌ : ✅

// Q2(b) Line 2 aur line 4 mein browserName alag kyun hai? (setupA aur setupB mein kya fark hai?)
//   Why: line 1 me setupA function me browserName function scopped variable tha and vo return kar raha tha
// function me butglobal wale variable kivalue ko change nhi kar raha tha. line 2 me browserName global se pick hua 
// line 4 me browserName is liye change hua kuki line3 me setupB function me global variable update ho 
// gaya tha and line 4 me bhi global variable access kiya


// ==================== Q3: closure (apna code) ====================
// Kaam: createIdGenerator(prefix) function likho.
//   - bahar wale (outer) function mein ek counter rakho jo 0 se shuru ho
//   - andar wala (inner) function return karo, jo har call pe:
//       counter mein 1 jode
//       `${prefix}-${counter}` return kare
// Function ke neeche yeh 5 lines EXACT paste karo:
//
//   const nextOrder = createIdGenerator("ORD");
//   const nextInvoice = createIdGenerator("INV");
//   console.log(nextOrder());
//   console.log(nextOrder());
//   console.log(nextInvoice());
//
// Expected output (bilkul aisa hi aana chahiye):
//   ORD-1
//   ORD-2
//   INV-1
//
// ❌ aaye to apna FUNCTION theek karo, 5 lines ya expected output nahi.

// Q3(a) APNA CODE yahan likho:

function createIdGenerator(prefix) {
  let counter = 0;
  return function () {
    counter += 1;
    return `${prefix}-${counter}`;
  }
}

const nextOrder = createIdGenerator("ORD");
const nextInvoice = createIdGenerator("INV");
console.log(nextOrder());
console.log(nextOrder());
console.log(nextInvoice());

//   Actual:
// ORD-1
// ORD-2
// INV-1
//   ✅ / ❌ : ✅ 

// Q3(b) INV 1 se kyun shuru hua, jabki ORD 2 tak pahunch chuka tha? (backpack)
//   Why: kuki nextInvoice ye function 1st time execute hua and uss time counter 0 se start hua
// why: “createIdGenerator("INV") ek alag outer call tha → naya kamra → naya backpack → apna counter = 0. nextInvoice() (inner) ne sirf usi naye counter mein +1 kiya.”
// Counter outer call (createIdGenerator(...)) pe banta hai, inner call (nextInvoice()) pe nahi.

// ==================== Q4: var vs let loop ====================
for (var k = 0; k < 2; k++) { // 0 1
  setTimeout(() => console.log(`var k = ${k}`), 0);
}

for (let m = 0; m < 2; m++) { // 0 1
  setTimeout(() => console.log(`let m = ${m}`), 0);
}

console.log("Loops done");

// ⚠️ Dhyan do: Q4 ke callbacks "baad mein" chalte hain, isliye unka output
//    file ke SABSE AAKHIR mein (baaki sab normal lines ke baad) dikhega.

// Q4(a) Q4 ka output (5 lines) ⚠️ order + loop 0 se shuru hota hai aur < 2 hai
//   Guess:
//  Loops done -> var k = 2 -> var k = 2 -> let m = 0 -> let m = 1
//   Actual:
// Loops done
// var k = 2
// var k = 2
// let m = 0
// let m = 1

//   ✅ / ❌ : ✅ 

// Q4(b) var wali dono lines mein same number kyun, aur WAHI number kyun? (loop kab ruka?)
//   Why: kuki jab loop break hua to uss time k ki value 2 thi and var function scopped hai
// to k ki value every time new nahi banti so jab loop break hua to 2 thi value so callback
// last me execute hua and k ki value 2 print ki dono execution me


// ==================== Q5: this ====================
const cart = {
  owner: "Asha",
  showNormal: function () {
    return `Normal: ${this.owner}`;
  },
  showArrow: () => {
    return `Arrow: ${this.owner}`;
  },
};

console.log(cart.showNormal());   // line 1
console.log(cart.showArrow());    // line 2 ⚠️

const showFn = cart.showNormal;
console.log(showFn());            // line 3 ⚠️

// Q5(a) Output (3 lines)
//   Guess:
//  Normal: Asha -> Arrow: undefined -> Normal: undefined
//   Actual:
// Normal: Asha
// Arrow: undefined
// Normal: undefined

//   ✅ / ❌ : ✅

// Q5(b) Line 2 mein Asha kyun nahi aaya? (1 line)
//   Why: kuki arrow function ka this nhi hota and vo upper wale function ka this leta hai
// upper koi user defined function nhi hai to vo node ka default {} ye leta hai

// Q5(c) Line 3 mein Asha kyun nahi aaya? (1 line, dot se pehle kaun?)
//   Why: kuki showFn() me dot nhi hai and usse nhi pta ye kiska object hai


// ==================== BONUS (optional): test mein shared variable ====================
let userEmail;                                  // file level (shared fridge)

function testSignup() {
  userEmail = "new_user@example.com";
  console.log(`Signup with ${userEmail}`);
}

function testLogin() {
  console.log(`Login with ${userEmail}`);
}

testLogin();          // Playwright ne login test PEHLE chala diya
testSignup();

// Bonus(a) Output (2 lines)
//   Guess:
//  Login with undefined -> Signup with new_user@example.com
//   Actual:
// Login with undefined
// Signup with new_user@example.com
//   ✅ / ❌ : ✅ 

// Bonus(b) Yeh bug kyun hai, aur Playwright mein isko kaise theek karoge? (1-2 lines, code nahi likhna)
//   Answer: ye bug iss liye hai kuki userEmail ki value hmm testSignup function me assign kar rahe hai
// and testLogin pahle execute hua to value uss time assign nhi thi to undefined aaya
// Fix: same email se signup and login karna hai to dono function me same email likho


// ===================== ⚠️ TRAP 1 (Q1c check): sabse AAKHIR mein uncomment karna =====================
function runSuiteTrap() {
  if (true) {
    let note = "slow browser";
  }
  console.log(note);
}
runSuiteTrap();
//
//   Actual (copy exactly): ReferenceError: note is not defined
//   ✅ / ❌ (Q1c guess se compare karo):  ✅ 
//   Guess: ReferenceError: note is not defined
//   Why: kuki let variable hai and voblocked scopped hai only if ke ander access kar sakte hai

//   Uncomment karne ke baad Q4 ke callbacks print hue ya nahi? Kyun? (1 line)
//   Answer: nhi chalenge kuki yaha referranceError aa jayega and callback sabse last me chalte hai