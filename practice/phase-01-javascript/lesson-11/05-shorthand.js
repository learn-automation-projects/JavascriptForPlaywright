// Lesson 1.11 - Step 5 TASK: shorthand (property, method, computed key)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 05-shorthand.js

// (a) Property shorthand
const username = "viewer01";
const role = "viewer";

const user = { username, role, active: true };
console.log("a)", user);
//   Guess:
// a) { username: 'viewer01', role: 'viewer', active: true };
//   Actual: a) { username: 'viewer01', role: 'viewer', active: true }
//   ✅ / ❌ :✅ 


// (b) Kaam: neeche function ki RETURN line ko shorthand mein chhota karo.
//     Original line ko HI edit karo (nayi function mat banao).
//     Purani line chahiye toh upar  // before: ...  comment bana ke rakh lo.
//     Output same rehna chahiye.
function buildUser(name, email) {
  // return { name: name, email: email, role: "viewer" };
  return { name, email, role };
}
console.log("b)", buildUser("Ravi", "ravi@test.com"));
//   Guess: b) { name: 'Ravi', email: 'ravi@test.com', role: 'viewer' }
//   Actual: b) { name: 'Ravi', email: 'ravi@test.com', role: 'viewer' }
//   ✅ / ❌ :✅ 
//   Sawaal: "role" ko shorthand mein kyun NAHI likh sakte? (1 line)
//   Answer: kuki role variable declare nhi hai and likhte to not defined wala error aata


// (c) Method shorthand
const cartPage = {
  itemCount: 3,
  summary() {
    return "Items: " + this.itemCount;
  },
};
console.log("c1)", cartPage.summary()); // Items: 3
console.log("c2)", cartPage.summary); // [Function: summary]
//     Pehle batao: c1 kya RETURN karta hai? (text / function)  → text
//                  c2 kya deta hai?        (text / function)  → function
//   Guess: c1) Items: 3 -> c2) [Function: summary]
//   Actual: c1) Items: 3 -> c2) [Function: summary]
//   ✅ / ❌ : ✅ 
//   Why (1 line): c1 aur c2 mein EXACT farq kya hai?
//   Answer: c1 function ko call karke cuntion kioutputshowkar raha hai jabki cs function ko point kar
// raha hai call nhi


// (d) Computed key
const env = "staging";
const d1 = { env: "https://staging.myapp.com" };
const d2 = { [env]: "https://staging.myapp.com" };
console.log("d1)", d1);
console.log("d2)", d2);
//   Guess:
// d1) { env: 'https://staging.myapp.com' };
// d2) { staging: 'https://staging.myapp.com' };

//   Actual:
// d1) { env: 'https://staging.myapp.com' }
// d2) { staging: 'https://staging.myapp.com' }
//   ✅ / ❌ :   ✅
//   Why (1 line): d1 aur d2 mein key ka naam alag kyun bana? Har line mein key kahan se aayi?
//   Answer: kuki d1 me key name env hai (key: value) jabki d2 me key name variable env ki value staging hai
// ek me key defined hai and 2nd me key variable ki value se aayegi


// (e) Kaam: ek function likho  buildFilter(fieldName, value)
//     Yeh ek object RETURN kare jisme:
//       - key ka naam = fieldName ki VALUE, aur uski value = value
//       - ek aur key: page → 1
//     Neeche ki 2 call lines already likhi hain, unhe rehne do.
//     Expected output:
//       e1) { status: 'failed', page: 1 }
//       e2) { browser: 'firefox', page: 1 }

// YOUR CODE (function):

function buildFilter(fieldName, value) {
  return { [fieldName]: value, page: 1 };
}

// const buildFilter = (fieldName, value) => {
//   return { [fieldName]: value, page: 1 };
// }

console.log("e1)", buildFilter("status", "failed"));
console.log("e2)", buildFilter("browser", "firefox"));
//   Guess: 
// e1) { status: 'failed', page: 1 }
// e2) { browser: 'firefox', page: 1 }
//   Actual:
// e1) { status: 'failed', page: 1 }
// e2) { browser: 'firefox', page: 1 }
//   ✅ / ❌ :   ✅


// ===================== ⚠️ TRAP: neeche hi rehne do =====================
// (f) Yeh line kya karegi? Chalegi ya error? Error ho toh NAAM + message likho.
//     Dhyan do: "username" variable upar bana hai. "phone" naam ka variable kahin bana hai?
const payload = { username, phone };
console.log("f)", payload);
//   Guess: ReferenceError: phone is not defined
//   Actual (error ki pehli line exact copy): ReferenceError: phone is not defined
//   ✅ / ❌ :✅ 
//   Why (1 line): shorthand { phone } ke peeche JS asal mein kya likhta hai, jo fail hua?
//   Answer: JS check karta hai ki variable phone kaha hai agar nhi hai to not defined error
// de deta hai
