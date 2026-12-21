// Lesson 1.11 - Step 11 TASK: structuredClone (deep copy) + Object.freeze
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why
// Run: node 11-deep-copy-freeze.js

// (a) Deep copy
const sharedUser = { name: "Asha", address: { city: "Pune" }, roles: ["viewer"] };
const myUser = structuredClone(sharedUser);
myUser.address.city = "Delhi"; //  { name: 'Asha', address: { city: 'Delhi' }, roles: ['viewer'] };
myUser.roles.push("admin"); // { name: 'Asha', address: { city: 'Delhi' }, roles: ['admin'] };

console.log("a1)", sharedUser); // { name: 'Asha', address: { city: 'Pune' }, roles: [ 'viewer' ] }
console.log("a2)", myUser.address === sharedUser.address); // false
console.log("a3)", myUser.roles === sharedUser.roles); // false
//     Pehle yeh batao (Guess se PEHLE): structuredClone ne kitne NAYE ghar banaye?: yes
//     (bahar wala object? address object? roles array?)  → sab naye banaye
//   Guess:
// a1) { name: 'Asha', address: { city: 'Pune' }, roles: [ 'viewer' ] }
// a2) false
// a3) false
//   Actual:
//   ✅ / ❌ :✅ 
//   Why (1 line): agar structuredClone ki jagah { ...sharedUser } hota, toh a1 mein city kya aati? Kyun?
//   Answer: Delhi
// Delhi. Spread sirf bahar wala object naya banata hai, address ka sirf address copy hota hai
//  (shared). Toh myUser.address.city badla → sharedUser mein bhi Delhi."


// (b) Kaam: test isolation
//     fixture = sab tests ka common data. runTest us data mein cart item jodta hai (mutation).
const fixture = { user: "qa-bot", cart: [] };

function runTest(data) {
  data.cart.push("shoes");
  return data.cart.length;
}

//     Rule 1: runTest ko 2 baar chalana hai, aur DONO baar result 1 aana chahiye.
//     Rule 2: fixture.cart hamesha khaali [] rehna chahiye.
//     Rule 3: runTest function ko mat badlo. Sirf use kya DATA bhejte ho, woh badlo.
//     Hint: har call se pehle fixture ki DEEP copy banao.
//     Result const mein store karo:  const run1 = ...   const run2 = ...
//     Neeche wali console.log lines already likhi hain, unhe rehne do.
//     Expected output:
//       b1) 1 1
//       b2) { user: 'qa-bot', cart: [] }

// YOUR CODE (2 lines):
const run1Fixture = structuredClone(fixture);
const run2Fixture = structuredClone(fixture);

const run1 = runTest(run1Fixture);
const run2 = runTest(run2Fixture);

console.log("b1)", run1, run2);
console.log("b2)", fixture);
//   Guess:
// b1) 1 1
// b2) { user: 'qa-bot', cart: [] }
//   Actual:
// b1) 1 1
// b2) { user: 'qa-bot', cart: [] }
//   ✅ / ❌ : ✅ 
//   Sawaal: agar copy na banate aur seedha runTest(fixture) 2 baar chalate, toh run2 kya aata? (1 line)
//   Answer: 2 Kyunki pehli call fixture.cart mein "shoes" add kar deti hai. Dusri call usi cart mein ek aur "shoes" add karegi, jisse cart ki length 2 ho jaayegi.



// (c) Object.freeze
const envConfig = Object.freeze({ env: "staging", urls: { api: "https://api.staging.com" } });
envConfig.env = "prod";
envConfig.urls.api = "https://api.prod.com";

console.log("c1)", envConfig.env); //staging
console.log("c2)", envConfig.urls.api); // https://api.prod.com
//     Hint: freeze ne kaunsa level lock kiya? Error aata hai ya chupchaap ignore?
//  outer only and no error,ignore karta hai
//   Guess:
// c1) staging
// c2) https://api.prod.com
//   Actual:
// c1) staging
// c2) https://api.prod.com
//   ✅ / ❌ : ✅
//   Why (1 line): env nahi badla, par api badal gaya. EXACT farq kya hai?
//   Answer: freeze bhi SHALLOW hai: andar ka object lock nahi hua iss liye api update ho gaya
// env bahar wale object ki key hai, freeze ne us level ko lock kiya → "prod" ignore hua, staging hi raha

// ===================== ⚠️ TRAP: neeche hi rehne do =====================
// (d) Is object mein ek method hai. structuredClone kya karega?
const cartPage = {
  items: 2,
  summary() { return "Items: " + this.items; },
};
const cartCopy = structuredClone(cartPage);
console.log("d)", cartCopy);
//   Guess: DataCloneError
//   Actual (error ki line jisme NAAM ho, woh exact copy karo): DOMException [DataCloneError]: summary() { return "Items: " + this.items; } could not be cloned.
//   ✅ / ❌ :  ✅ 
//   Why (1 line): kyun? structuredClone kya copy nahi kar sakta?
//   Answer: structuredClone funtion ko clone nhi kar sakta
