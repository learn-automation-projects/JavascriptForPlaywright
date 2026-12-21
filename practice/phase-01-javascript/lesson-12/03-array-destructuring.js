// Lesson 1.12 - Step 3 TASK: Array destructuring
// Run: node 03-array-destructuring.js
//
// Har part ka tareeka:
//   1) "Pehle yeh batao" ka answer likho (khaali mat chhodna)
//   2) Guess likho (run karne se PEHLE)
//   3) File run karo, Actual EXACT copy karo (khaali nahi)
//   4) ✅ ya ❌ lagao
//   5) Why apne shabdon mein (value ke saath)

// =====================================================================
// (a) Position + skip
// =====================================================================
const testSteps = ["open", "login", "search", "checkout"];
const [firstStep, , thirdStep] = testSteps;
console.log("a)", firstStep, "|", thirdStep);

// Pehle yeh batao: kaunsi position (number) chhoot gayi, aur uski value kya thi? 
// Answer: 1st index login value
// Guess: a) open | search
// Actual: a) open | search
// ✅/❌: ✅

// =====================================================================
// (b) ⚠️ Default: array ki har position dhyaan se dekho
// =====================================================================
const [chrome, ff, safari = "webkit", mobile = "Pixel 7"] = ["chromium", "firefox", undefined];
console.log("b)", chrome, "|", safari, "|", mobile);

// Pehle yeh batao: array mein kitne items hain, aur position 2 pe kya rakha hai?
// Answer: 3 items hai and 2nd index pr undefined hai
// Guess: b) chromium | webkit | Pixel 7
// Actual: b) chromium | webkit | Pixel 7
// ✅/❌:✅
// Why: (safari aur mobile dono ke liye 1-1 line: value kya thi, default laga ya nahi)
// safari and mobile dono me default laga kuki safari me value undefined assign hui thi
// and mobile tha hi nhi to usse default undefined mila

// =====================================================================
// (c) Khud likho: swap
// =====================================================================
let currentEnv = "staging";
let nextEnv = "prod";

// Kaam: EK line likho jo currentEnv aur nextEnv ki values adla-badli kar de.
//   - teesra (temp) variable mat banana
//   - upar ki 2 `let` lines mat badlo
// YOUR CODE:
[currentEnv, nextEnv] = [nextEnv, currentEnv];
console.log("c)", currentEnv, "|", nextEnv);

// Pehle yeh batao: yahan `let` kyun zaroori hai, `const` kyun nahi chalega?
// Answer: kuki reassignmene karni thi values to let use kiya agar const karte to typeError aa jata
// Guess: c) prod | staging
// Actual: c) prod | staging
// ✅/❌:✅

// =====================================================================
// (d) Khud likho: for..of + Object.entries + [key, value]
// =====================================================================
const suiteDurations = { smoke: 45, sanity: 60, regression: 320, api: 90 };

// Kaam: for..of + Object.entries(suiteDurations) + [suite, seconds] use karo.
//   - SIRF wahi suites print karo jo 60 second se ZYADA hain (60 khud print NAHI hona chahiye)
//   - har line ka format bilkul aisa:  d) regression took 320s
// YOUR CODE:
for(const [suite, seconds] of Object.entries(suiteDurations)) {
  if(seconds > 60){
    console.log(`d) ${suite} took ${seconds}s`);
  }
}

// Pehle yeh batao: kitni lines print honi chahiye, aur kaun-kaun si suites?
// Answer: 2 lines regression and api suite ki kuki time more than 60 seconds hai
// Guess:
// d) regression took 320s
// d) api took 90s
// Actual:
// d) regression took 320s
// d) api took 90s
// ✅/❌: ✅
// Check: kya `sanity` (60) print hua? (spec: 60 se ZYADA): no

// =====================================================================
// (e) Function 2 cheezein return kare
// =====================================================================
function getResult(status) {
  return status === 200 ? ["PASS", "OK"] : ["FAIL", `Got ${status}`];
}
const [verdict, message] = getResult(404);
console.log("e)", verdict, "|", message);

// Pehle yeh batao: getResult(404) ne kaunsa array return kiya?
// Answer: false wala means Fail wala
// Guess: e) FAIL | Got 404
// Actual: e) FAIL | Got 404
// ✅/❌:✅

// =====================================================================
// (f) ⚠️ TRAP (sabse neeche, kyunki crash karega)
// =====================================================================
const apiUser = { id: 7, name: "Asha" };
// before: const [id] = apiUser;
const { id } = apiUser;
console.log("f)", id);

// (f1) Pehle run karo, crash dekho.
// Pehle yeh batao: apiUser array hai ya object?
// Answer: object hai
// Guess (error ka naam + poora message): TypeError: apiUser is not iterable
// Actual (error ka naam + poora message): TypeError: apiUser is not iterable
// ✅/❌: ✅
// Why: kuki object ko hmm array me iterate kar rahe the

// (f2) Ab FIX karo: sirf `const [id] = apiUser;` line ko usi jagah badlo, taaki `id` = 7 aaye.
//   - purani line ke aage `// before:` laga ke rakh sakte ho
//   - apiUser ya console.log line mat badlo
// Fix Actual: f) 7
// ✅/❌:✅
