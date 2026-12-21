// Lesson 1.11 - FINAL KNOWLEDGE CHECK (5 sawaal + optional Bonus)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Har sub-part bharo. "Pehle yeh batao" wali lines GUESS se pehle bharo.
// ✅ se pehle 2 check: Guess = Actual? Aur Actual = Expected (jahan diya hai)?
// Run: node 13-knowledgeCheck.js
const { isDeepStrictEqual } = require("node:util");   // toEqual jaisa (deep equal)


// ======================= Q1: Config + key access =======================
const envUrls = { dev: "https://dev.app.com", staging: "https://staging.app.com" };
const env = "staging";
const settings = { retries: 2, video: undefined };

console.log("Q1a)", envUrls.env, "|", envUrls[env]);
console.log("Q1b)", envUrls.qa?.length ?? "no-url");
console.log("Q1c)", settings.video, "|", Object.hasOwn(settings, "video"), "|", Object.hasOwn(settings, "trace"));
//   Guess:
// Q1a) undefined | https://staging.app.com
// Q1b) no-url
// Q1c) undefined | true | false
//   Actual:
// Q1a) undefined | https://staging.app.com
// Q1b) no-url
// Q1c) undefined | true | false
//   ✅ / ❌ : ✅ 
//   Why (Q1a, 1 line): envUrls.env aur envUrls[env] mein JS kaunsi key dhoondhta hai? (dono ka naam likho)
//   Answer:
// envUrls.env → JavaScript literal key "env" dhoondhta hai.
// envUrls[env] → JavaScript variable env ki value "staging" read karta hai, phir "staging" key dhoondhta hai.


// ======================= Q2: keys / entries / computed key =======================
const resultsByBrowser = { chromium: "passed", firefox: "failed", webkit: "failed" };

console.log("Q2a)", Object.keys(resultsByBrowser).length);
const field = "status";
console.log("Q2b)", { [field]: "failed", field: "x" });
//     Pehle yeh batao: Q2b ke object mein kitni keys hongi, aur unke naam kya honge?  →
//   Guess:
// Q2a) 3
// Q2b) { status: 'failed', field: 'x' }

//   Actual:
// Q2a) 3
// Q2b) { status: 'failed', field: 'x' }
//   ✅ / ❌ : ✅ 

// Q2c) Kaam: for..of + Object.entries se SIRF failed browsers ke naam print karo.
//      Print format (har line):  Q2c) firefox
//      Expected output:
//        Q2c) firefox
//        Q2c) webkit

// YOUR CODE (loop):

for (const [browser, status] of Object.entries(resultsByBrowser)) {
  if (status === 'failed') {
    console.log(`Q2c) ${browser}`);
  }
}
//   Guess:
// Q2c) firefox
// Q2c) webkit
//   Actual:
//        Q2c) firefox
//        Q2c) webkit
//   ✅ / ❌ : ✅
// ======================= Q3: Reference vs value =======================
let count1 = 5;
let count2 = count1;
count2 = 9; // 9

const cfgA = { headless: true };
const cfgB = cfgA;
cfgB.headless = false;

console.log("Q3a)", count1, "|", cfgA.headless, "|", cfgA === cfgB);
console.log("Q3b)", [5] === [5], "|", { a: 1 } == { a: 1 });
//     Pehle yeh batao: cfgA aur cfgB ke liye memory mein kitne objects (ghar) hain?  →
//   Guess: Q3a) 5 | false | true -> Q3b) false | false
//   Actual:
// Q3a) 5 | false | true
// Q3b) false | false
//   ✅ / ❌ :   ✅

//   Why (Q3a, 1 line): count1 nahi badla, par cfgA.headless badal gaya. EXACT farq kya hai?
//   Answer: count1 primitive value hai, isliye count2 ko uski independent copy mili; 
// lekin cfgA aur cfgB object ka same reference share karte hain, isliye cfgB.headless 
// change karne par cfgA.headless bhi change ho gaya.
//   Why (Q3b, 1 line): [5] === [5] false kyun? (2 shabd nahi, poori baat)
//   Answer: [5] === [5] false hai kyunki dono array literals alag-alag naye objects create karte
//  hain, aur JavaScript objects ko unke content se nahi, balki unke memory reference se 
// compare karta hai.


// ======================= Q4: Function mutation trap + fix =======================
const sharedTestUser = { name: "QA Bot", role: "viewer" };

// for 4a)
// function withAdminRole(user) {
//   user.role = "admin";
//   return user;
// }

// const adminUser = withAdminRole(sharedTestUser); // adminUser === sharedTestUser
// console.log("Q4a)", sharedTestUser.role, "|", adminUser === sharedTestUser);

//   Pehle yeh batao: withAdminRole ne NAYA object banaya? (haan / nahi)  →
//   Guess: Q4a) admin | true
//   Actual: Q4a) admin | true
//   ✅ / ❌ : ✅ 


// Q4b) Kaam: withAdminRole function ke ANDAR ki lines ko HI edit karo (nayi function mat banao),
//      taaki sharedTestUser kabhi na badle aur ek NAYA object return ho. Spread use karo.
//      Purani lines chahiye toh  // before: ...  comment bana lo.
//      Fix ke baad Q4a ki line ka expected output:   Q4a) viewer | false
//      (Upar wale Q4a Guess/Actual mat badlo. Neeche "Fix Actual" mein naya output likho.)

function withAdminRole(user) {
  return { ...user, role: "admin" }; // role: "admin" override kar raha hai key and value
}

const adminUser = withAdminRole(sharedTestUser);
console.log("Q4a)", sharedTestUser.role, "|", adminUser === sharedTestUser);
// Q4a) viewer | false

//   Fix Actual: Q4a) viewer | false

//   Sawaal: tests ke liye yeh fix kyun zaroori hai? (1 line, "shared" ya "flaky" ke saath)
//   Answer: Shared object mutate hone se ek test ka data doosre test ko affect kar sakta hai, 
// jisse tests flaky ho sakte hain. Spread se naya object banane par original shared data safe 
// rehta hai.


// ======================= Q5: Shallow vs deep copy + freeze =======================
const baseUse = { browserName: "chromium", viewport: { width: 1280 } };

const mobileUse = { ...baseUse };
mobileUse.browserName = "webkit";
mobileUse.viewport.width = 375;

console.log("Q5a)", baseUse.browserName, "|", baseUse.viewport.width, "|", mobileUse.viewport === baseUse.viewport);
//     Pehle yeh batao: spread ne kitne NAYE objects banaye? (bahar wala? viewport?)  →
//   Guess: Q5a) chromium | 375 | true
//   Actual: Q5a) chromium | 375 | true
//   ✅ / ❌ :
//   Why (1 line): browserName original mein nahi badla, par width badal gayi. EXACT farq kya hai?
//   Answer: browserName primitive value hai, isliye uski independent copy bani; lekin viewport 
// nested object hai, jiska reference share hua, isliye width change karne par original
//  bhi change ho gaya.

// Q5b) Kaam: neeche ek NAYA object tabletUse banao baseUse se, aisa ki tabletUse.viewport.width
//      badalne se baseUse pe KOI asar na ho. (Upar wali mobileUse line mat chhedo.)
//      Neeche ki 2 lines already likhi hain, unhe rehne do.
//      Expected output:   Q5b) 375 | 800 | false
//      (375 = baseUse ki width jo Q5a ke baad hai, kyunki upar wala bug use 375 kar chuka hai.)

// YOUR CODE (1 line):
const tabletUse = structuredClone(baseUse);

tabletUse.viewport.width = 800;
console.log("Q5b)", baseUse.viewport.width, "|", tabletUse.viewport.width, "|", tabletUse.viewport === baseUse.viewport);
//   Guess: Q5b) 375 | 800 | false
//   Actual: Q5b) 375 | 800 | false
//   ✅ / ❌ :  ✅

// Q5c)
const LIMITS = Object.freeze({ maxRetries: 3, wait: { ms: 500 } });
LIMITS.maxRetries = 10;
LIMITS.wait.ms = 1;
console.log("Q5c)", LIMITS.maxRetries, "|", LIMITS.wait.ms);
//   Guess: Q5c) 3 | 1
//   Actual: Q5c) 3 | 1
//   ✅ / ❌ :   ✅ 

// ======================= BONUS (optional) =======================
// Ek data factory chahiye jo:
//   Rule 1: defaultProfile ki saari keys de, overrides JEETEIN.
//   Rule 2: har call ka "prefs" object ALAG ho (shared nahi), taaki ek test ka prefs.theme
//           badalne se doosre test ya defaultProfile pe asar na ho.
//   Rule 3: defaultProfile kabhi na badle.
const defaultProfile = { name: "QA Bot", prefs: { theme: "light" } };
// YOUR CODE (function createProfile(overrides)):

function createProfile(override) {
  const newProfile = structuredClone(defaultProfile);
  const updatedProfile = { ...newProfile, ...override };
  // Object.assign(newProfile, override);
  // yaha upper new object me override kar rahe hai jo parameter me object hai usse
  return updatedProfile;
}

const p1 = createProfile({ name: "Asha" });
const p2 = createProfile({});
p1.prefs.theme = "dark";
console.log("B1)", p1);
console.log("B2)", p2.prefs.theme, "|", defaultProfile.prefs.theme);
console.log("B3)", isDeepStrictEqual(p2, defaultProfile), "|", p2 === defaultProfile);
//   Expected output:
//     B1) { name: 'Asha', prefs: { theme: 'dark' } }
//     B2) light | light
//     B3) true | false
//   Guess:
// B1) { name: 'Asha', prefs: { theme: 'dark' } }
// B2) light | light
// B3) true | false
//   Actual:
// B1) { name: 'Asha', prefs: { theme: 'dark' } }
// B2) light | light
// B3) true | false
//   ✅ / ❌ :  ✅
//   Sawaal: Playwright mein p2 ko defaultProfile se compare karna ho, toh toBe ya toEqual? Kyun? (1 line)
//   Answer: p2 aur defaultProfile alag objects hain, isliye toBe reference check mein fail hoga, jabki toEqual dono objects ki properties aur values compare karta hai.
