// Lesson 1.12 - Step 5 TASK (chhota): sirf spread ke NAYE points
// Run: node 05-spread.js
//
// Har part ka tareeka:
//   1) "Pehle yeh batao" ka answer likho (khaali mat chhodna)
//   2) Guess likho (run karne se PEHLE)
//   3) File run karo, Actual EXACT copy karo (khaali nahi)
//   4) ✅ ya ❌ lagao (har part mein, bhoolna mat)
//   5) Why apne shabdon mein (value ke saath)

// =====================================================================
// (a) Function ko items alag-alag dena
// =====================================================================
const responseTimes = [320, 1500, 880];
console.log("a)", Math.max(responseTimes), "|", Math.max(...responseTimes), "|", Math.min(...responseTimes));

// Pehle yeh batao: pehli call `Math.max(responseTimes)` mein Math.max ko kitni cheezein mili, aur kya?
// Answer: 1 mili vo bhi array so NaN return kiya
// Pehle yeh batao: doosri call `Math.max(...responseTimes)` asal mein kis call jaisi ban gayi? (numbers likho)
// Answer: Math.max(320, 1500, 880); ...responseTimes array ke elements ko alag-alag arguments bana deta hai.
// Guess: a) NaN | 1500 | 320
// Actual: a) NaN | 1500 | 320
// ✅/❌:✅

// =====================================================================
// (b) Object mein undefined spread
// =====================================================================
const baseOptions = { browser: "chromium", headless: true };
const extraOptions = undefined;
const merged = { ...baseOptions, ...extraOptions };
console.log("b)", merged);

// Pehle yeh batao: yahan crash hoga ya nahi?
// Answer: nhi hoga crash
// Guess: b) { browser: 'chromium', headless: true }
// Actual:b) { browser: 'chromium', headless: true }
// ✅/❌:✅

// =====================================================================
// (c) Khud likho: nested override
// =====================================================================
const baseConfig = {
  retries: 0,
  use: { headless: true, viewport: { width: 1280, height: 720 } },
};

// Kaam: `const ciConfig = ...` EK line mein banao (spread se), jisme:
//   - retries = 2
//   - use.headless = false
//   - use.viewport BILKUL wahi rahe (width 1280, height 720)
//   - baseConfig khud NAHI badalna chahiye (koi `baseConfig.xyz = ...` nahi)
// YOUR CODE:

const ciConfig = { ...baseConfig, retries: 2, use: { ...baseConfig.use, headless: false } }

// Code ke baad `//` hatao:
console.log("c1)", ciConfig);
console.log("c2) baseConfig safe?", baseConfig.retries, baseConfig.use.headless);

// Pehle yeh batao: `use` ke andar bhi `...baseConfig.use` kyun lagana padega? (na lagao toh kya gayab hoga?)
// Answer: use: { headless: false } likhne se poora use box naye chhote box se replace ho jaata, 
// aur viewport gayab ho jaata. ...baseConfig.use purane use ki saari keys copy karta hai, 
// phir sirf headless badalta hai.

// Guess:
// c1) {
//   retries: 2,
//   use: { headless: false, viewport: { width: 1280, height: 720 } }
// }
// c2) baseConfig safe? 0 true
// Actual:
// c1) {
//   retries: 2,
//   use: { headless: false, viewport: { width: 1280, height: 720 } }
// }
// c2) baseConfig safe? 0 true
// ✅/❌:✅
// Check: kya viewport bacha? kya baseConfig safe raha?: yes 

// =====================================================================
// (d) Khud likho: missing array ko safe spread
// =====================================================================
const smoke = ["login", "search"];
const fromEnv = undefined;   // jaise environment ne extra tests nahi diye
const fromEnv2 = ["cart"];   // jaise environment ne 1 extra test diya

// Kaam: 2 lines likho:
//   `const runList  = ...`  -> "setup", phir smoke ke saare, phir fromEnv ke saare
//   `const runList2 = ...`  -> "setup", phir smoke ke saare, phir fromEnv2 ke saare
//   - dono lines mein BILKUL same pattern ho (sirf fromEnv / fromEnv2 ka naam alag)
//   - undefined pe crash NAHI hona chahiye
// YOUR CODE:

const runList  = [ "setup", ...smoke, ...fromEnv ?? [] ];
const runList2 = [ "setup", ...smoke, ...fromEnv2 ?? [] ];

// Code ke baad `//` hatao:
console.log("d)", runList, "|", runList2);

// Pehle yeh batao: fromEnv (undefined) ke liye `??` ke baad kya milega? aur fromEnv2 ke liye?
// Answer: fromEnv (undefined) ke liye `??` ke baad [] milega (empty array) aur fromEnv2 ke liye  ["cart"] 
// Guess: d) [ 'setup', 'login', 'search' ] | [ 'setup', 'login', 'search', 'cart' ]
// Actual: d) [ 'setup', 'login', 'search' ] | [ 'setup', 'login', 'search', 'cart' ]
// ✅/❌:✅

// =====================================================================
// (e) ⚠️ TRAP (sabse neeche, kyunki crash karega)
// =====================================================================
const crashList = [...smoke, ...fromEnv];
console.log("e)", crashList);

// Pehle yeh batao: (b) mein undefined spread pe crash nahi hua tha. Yahan kyun hoga?
// Answer: JavaScript error dega, kyunki undefined iterable nahi hai. Array spread ko iterable value chahiye.

// Guess (error ka naam + poora message): TypeError: fromEnv is not iterable
// Actual (error ka naam + poora message): TypeError: fromEnv is not iterable
// ✅/❌: ✅
// (Fix ki zaroorat nahi, fix aap (d) mein likh chuke ho. Yeh line aise hi rehne do.)
