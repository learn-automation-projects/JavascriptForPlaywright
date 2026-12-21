// Lesson 1.12 - FINAL KNOWLEDGE CHECK (5 sawaal + optional Bonus)
// RULE: Guess (run se pehle) -> Actual (run ke baad, screen se EXACT copy) -> ✅ ya ❌ -> Why
// Har sub-part bharo. "Pehle yeh batao" wali lines GUESS se pehle bharo.
// ✅ se pehle 2 check: (1) Guess = Actual?  (2) Actual = Expected (jahan diya hai)?  -> DONO haan, tabhi ✅
// Run: node 10-knowledgeCheck.js


// ======================= Q1: Destructuring + rename + default =======================
const settings = { browser: "firefox", retries: 0, video: null };
const { browser: browserName, retries = 3, video = "off", trace = "on" } = settings;

console.log("Q1a)", browserName, "|", retries, "|", video, "|", trace);
console.log("Q1b)", Object.hasOwn(settings, "trace"));

//   Pehle yeh batao: retries ki value 0 hai. Kya default 3 lagega?  -> 0 default nhi lagega
//   Pehle yeh batao: video ki value null hai. Kya default "off" lagega?  -> nhi null hi aayega
//   Guess:
// Q1a) firefox | 0 | null | on
// Q1b) false
//   Actual:
// Q1a) firefox | 0 | null | on
// Q1b) false
//   ✅ / ❌ :✅
//   Why (Q1b, 1 line): default lagne se settings object mein nayi key judti hai ya nahi?
//   Answer: nhi judti, Destructuring me mutation nhi hota

// ======================= Q2: Fixtures (params destructuring) =======================
const fakePage = { goto(url) { console.log("Q2) page.goto ->", url); } };

function test(title, callback) {
  const fixtures = { page: fakePage, baseURL: "https://qa.shop.com", browserName: "chromium" };
  callback(fixtures);
}

// Kaam: neeche test() ko call karo. Callback mein destructuring se SIRF page aur baseURL lo,
//       aur page.goto ko template literal se "/cart" wala URL do.
// Expected output (BILKUL yahi):
//   Q2) page.goto -> https://qa.shop.com/cart
// YOUR CODE:

test("Test Title", ({page, baseURL, pages}) => {
  page.goto(`${baseURL}/cart`);
});

//   Pehle yeh batao: callback mein { page } ki jagah { pages } likhte, toh `pages` ki value kya hoti? (sirf likho, run mat karo)
//   Answer: undefined

//   Guess:
// Q2) page.goto -> https://qa.shop.com/cart
//   Actual:
// Q2) page.goto -> https://qa.shop.com/cart
//   ✅ / ❌ :  ✅


// ======================= Q3: Spread (nested override) =======================
const baseConfig = {
  retries: 0,
  use: { headless: true, viewport: { width: 1280, height: 720 } },
};

// Kaam: `const mobileConfig = ...` EK line mein (spread se), jisme:
//   - retries = 1
//   - use.viewport.width = 375
//   - use.headless aur use.viewport.height WAHI rahein
//   - baseConfig khud NAHI badle
// YOUR CODE:
const mobileConfig = { ...baseConfig, retries: 1, use: {...baseConfig.use, viewport: {...baseConfig.use.viewport, width: 375}}};

// Code ke baad `//` hatao:
console.log("Q3a)", JSON.stringify(mobileConfig));
console.log("Q3b) base safe?", baseConfig.retries, baseConfig.use.viewport.width);

// Expected:
//   Q3a) {"retries":1,"use":{"headless":true,"viewport":{"width":375,"height":720}}}
//   Q3b) base safe? 0 1280

//   Pehle yeh batao: is line mein `...` kitni baar lagega, aur har ek SPREAD hai ya REST?
//   Answer: 3 baar and ye spread hai

//   Guess:
// Q3a) {"retries":1,"use":{"headless":true,"viewport":{"width":375,"height":720}}}
// Q3b) base safe? 0 1280
//   Actual:
// Q3a) {"retries":1,"use":{"headless":true,"viewport":{"width":375,"height":720}}}
// Q3b) base safe? 0 1280
//   ✅ / ❌ : ✅

// ======================= Q4: Rest =======================
const [first, , third, ...others] = ["login", "cart", "search", "pay", "logout"];
console.log("Q4a)", first, "|", third, "|", others);

// Kaam: arrow function `failSummary` likho:
//   - pehla param `suite`, baaki sab statuses -> rest param
//   - return kare (template se) BILKUL is format mein:  "smoke: 2 failed"
//   - ginti "fail" wale statuses ki ho (filter + length), hard-code nahi
// Expected output:
//   Q4b) smoke: 2 failed | api: 0 failed
// YOUR CODE:
const failSummary = (suite, ...statuses) => `${suite}: ${statuses.filter((status) => status === "fail").length} failed`;

// Code ke baad `//` hatao:
console.log("Q4b)", failSummary("smoke", "pass", "fail", "fail"), "|", failSummary("api"));

//   Pehle yeh batao: Q4a mein `, ,` (do comma) ka kya matlab hai? Aur `others` mein kitne items?
//   Answer: `, ,` iskamatlab second element of an array and others me 1st, 2nd and 3rd ko chodhkar sab aayenge

//   Pehle yeh batao: failSummary("api") mein statuses ki value kya hogi?
//   Answer: []

//   Guess:
// Q4a) login | search | [ 'pay', 'logout' ]
// Q4b) smoke: 2 failed | api: 0 failed
//   Actual:
// Q4a) login | search | [ 'pay', 'logout' ]
// Q4b) smoke: 2 failed | api: 0 failed
//   ✅ / ❌ :  ✅ 

// ======================= Q5: Template + ES6 tools (page ka data) =======================
const orderNo = 7;
const titleOnPage = "  Order #7 CONFIRMED  ";
const amountOnPage = "Rs.1,02,500";

// Kaam: 3 variables banao:
//   orderId     -> "ORD-0007"  (orderNo se, padStart se; "0007" hard-code nahi)
//   isConfirmed -> titleOnPage mein "confirmed" hai? (⚠️ page pe CAPITAL hai -> phir bhi true aana chahiye)
//   amount      -> 102500 NUMBER (string nahi) -> spaces/Rs./SAARE commas hatao, phir Number
// Expected output (BILKUL yahi):
//   Q5) ORD-0007 | true | 102500 | number
// YOUR CODE:
const orderId = `ORD-${String(orderNo).padStart(4, "0")}`;
const isConfirmed = titleOnPage.trim().toLowerCase().endsWith("confirmed");
const amount = Number(amountOnPage.replace("Rs.", "").replaceAll(",", ""));

// Code ke baad `//` hatao:
console.log("Q5)", orderId, "|", isConfirmed, "|", amount, "|", typeof amount);

//   Pehle yeh batao: amount mein Number() na lagao, toh typeof kya aayega?
//   Answer: string
//   Guess:
// Q5) ORD-0007 | true | 102500 | number
//   Actual:
// Q5) ORD-0007 | true | 102500 | number
//   ✅ / ❌ : ✅ 

// ======================= BONUS (optional) ⚠️ TRAP — sabse neeche, kyunki crash karega =======================
// Config file mein `use` likhna bhool gaye
const brokenConfig = { retries: 2 };
const { use: { baseURL } } = brokenConfig;
console.log("Bonus)", baseURL);

//   Pehle yeh batao: crash kyun hoga? (use ki value kya hai?)
//   Answer: Crash hoga, kyunki brokenConfig mein use property exist nahi karti,
//  isliye use ki value undefined hai. JavaScript undefined ke andar se baseURL 
// destructure nahi kar sakta. Isliye TypeError aayega.

//   Guess (error ka naam + poora message): TypeError: Cannot read properties of undefined (reading 'baseURL')
//   Actual (error ka naam + poora message): TypeError: Cannot read properties of undefined (reading 'baseURL')
//   ✅ / ❌ : ✅
//   Fix (sirf likho, run nahi): ek chhota badlaav jisse crash na ho aur baseURL undefined aaye
//   Fix: const { use: { baseURL } = {} } = brokenConfig;