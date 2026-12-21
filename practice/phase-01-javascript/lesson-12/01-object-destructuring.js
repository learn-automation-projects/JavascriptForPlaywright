// Lesson 1.12 - Step 1 TASK: Object destructuring (basic, rename, default)
// Run: node 01-object-destructuring.js
//
// Har part ka tareeka:
//   1) "Pehle yeh batao" ka answer likho (khaali mat chhodna)
//   2) Guess likho (run karne se PEHLE)
//   3) File run karo, Actual EXACT copy karo (khaali nahi)
//   4) ✅ ya ❌ lagao
//   5) Why apne shabdon mein (output ki value ke saath)

// =====================================================================
// (a) Basic: box se 2 cheezein nikaalo
// =====================================================================
const testUser = { name: "Asha", role: "viewer", isActive: true };
const { name, isActive } = testUser;
console.log("a)", name, "|", isActive);

// Pehle yeh batao: is line se kitne variables bane, aur unke naam kya hain?
// Answer: 2 variable name and isActive
// Guess: a) Asha | true
// Actual: a) Asha | true
// ✅/❌:✅

// =====================================================================
// (b) Rename
// =====================================================================
const response = { status: 200, body: "OK" };

const { status: apiStatus } = response; // apiStatus = response.status
console.log("b)", apiStatus);

// Pehle yeh batao: is line ke baad kaunsa variable bana: `status` ya `apiStatus`? 
// Answer: apiStatus
// Guess: b) 200
// Actual: b) 200
// ✅/❌: ✅

// =====================================================================
// (c) ⚠️ Default: dhyaan se dekho har key ki value kya hai
// =====================================================================
const runConfig = { workers: 0, headless: false, retries: undefined };
const { workers = 4, headless = true, retries = 2, timeout = 30000 } = runConfig;
console.log("c)", workers, "|", headless, "|", retries, "|", timeout);

// Pehle yeh batao: in 4 mein se kis-kis pe default lagega? (workers / headless / retries / timeout)
// Answer: retries and timeout
// Guess: c) 0 | false | 2 | 30000
// Actual: c) 0 | false | 2 | 30000
// ✅/❌: ✅
// Why: (har ek ke liye 1 line: value kya thi, default laga ya nahi, kyun)

// Variable	    Original            value	  Defaultlaga?	  Reason
// workers	    0	                4	    ❌ No	        0 defined hai, isliye default nahi laga.
// headless	    false	            true	❌ No	        false ek valid value hai, default nahi laga.
// retries	    undefined	        2	    ✅ Yes	        Value undefined hai, isliye default apply hua.
// timeout	    Property missing	30000	✅ Yes	        Property missing hai, isliye default apply hua.

// =====================================================================
// (d) Khud likho: 3 lines ko 1 destructuring line se badlo
// =====================================================================
const settings = { baseURL: "https://qa.app.com", user: "qa_admin" };

// before
// const baseURL = settings.baseURL;
// const loginUser = settings.user;
// const locale = settings.locale ?? "en-US";

const { baseURL, user: loginUser, locale= "en-US" } = settings;

console.log("d)", baseURL, "|", loginUser, "|", locale);

// Kaam:
//   - Upar ki 3 `const` lines ki jagah SIRF 1 line likho: `const { ... } = settings;`
//   - Purani 3 lines delete mat karo, unke aage `// before:` laga ke comment kar do
//     (warna same naam 2 baar banega -> error)
//   - Variable ke naam wahi rehne chahiye: baseURL, loginUser, locale
//   - `user` key ko `loginUser` naam do (rename), `locale` ka default "en-US"
//   - `console.log("d)" ...)` wali line mat badlo
// Pehle yeh batao: `user` ko `loginUser` naam dene ke liye kaunsa sign use hoga?
// Answer: user: loginUser (:)
// Guess (output): d) https://qa.app.com | qa_admin | en-US
// Actual: d) https://qa.app.com | qa_admin | en-US
// ✅/❌: ✅