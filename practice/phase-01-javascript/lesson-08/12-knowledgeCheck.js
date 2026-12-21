// Lesson 1.8 - Knowledge Check (5 questions + optional Bonus)
// RULE for every part: Guess (before run) → Actual (after run, copied exactly) → ✅ or ❌ → Why (if asked or if ❌)

// ==================== Q1: return vs console.log ====================
function getTitle(page) {
  console.log(`Title of ${page}`);
}

const title = getTitle("Home"); // undefined
console.log(`Saved: ${title}`);

// Q1(a) Output (2 lines)
//   Guess:
//  Title of Home
//  Saved: undefined

//   Actual:
//  Title of Home
//  Saved: undefined

// ✅ 

// Q1(b) Why does the second line show what it shows?
//  undefined kuki return statement nhi hai only print karwaya hai

// Q1(c) Fix: change ONLY ONE line inside getTitle so that Q1 prints exactly this ONE line:
//   Saved: Title of Home
// return `Title of ${page}` instead ofconsole.log(...);

function getTitleNew(page) {
  return `Title of ${page}`;
}

const titleNew = getTitleNew("Home");
console.log(`Saved: ${titleNew}`);

// ==================== Q2: parameters + default ====================
function createUser(name, role = "viewer") {
  return `${name} (${role})`;
}

console.log(createUser("Asha", "admin"));
console.log(createUser("Ravi"));
console.log(createUser("John", null));
console.log(createUser());

// Q2 Output (4 lines) ⚠️ look at line 3 and line 4 carefully
//   Guess:
// Asha (admin)
// Ravi (viewer)
// John (null)
// undefined (viewer)

//   Actual:
// Asha (admin)
// Ravi (viewer)
// John (null)
// undefined (viewer)


// ==================== Q3: guard clauses ====================
function getDiscount(price) {
  if (!price) {
    return "Price missing";
  }
  if (price > 1000) {
    return "10% off";
  }
  return "No discount";
}

console.log(getDiscount()); // Price missing
console.log(getDiscount(1500)); // 10% off
console.log(getDiscount(500)); // No discount
console.log(getDiscount(0)); // Price missing

// Q3(a) Trace getDiscount(0):  price = 0 → !price = ... → returns "..."
// price = 0 → !price = true → returns "Price missing"
// price = 1500 → !price = false → 1500 > 1000 → true → returns "10% off"
// price = 500 → !price = false → 500 > 1000 → false → returns "No discount"
// price = 0 → !price = true → returns "Price missing"

// Q3(b) A free item (price 0) is a VALID price. Expected output for the 4 lines above:
//   Price missing
//   10% off
//   No discount
//   No discount
//   Fix the function so the actual output matches EXACTLY. Do NOT change the 4 console.log lines.
//   Actual (after fix):
function getDiscountNew(price) {
  if (price === undefined) {
    return "Price missing";
  }
  if (price > 1000) {
    return "10% off";
  }
  return "No discount";
}
console.log(getDiscountNew()); // Price missing
console.log(getDiscountNew(1500)); // 10% off
console.log(getDiscountNew(500)); // No discount
console.log(getDiscountNew(0)); // No discount

// ==================== Q4: arrow function forms ====================
const a = (x) => x * 2; // return
const b = (x) => { x * 2; }; // no return
const c = (x) => ({ value: x }); // return object
const d = (x) => { value: x }; // no return

console.log(a(5));
console.log(b(5));
console.log(c(5));
console.log(d(5));

// Q4(a) Output (4 lines, copy the exact format Node prints)
//   Guess:
// 10
// undefined
// { value: 5 }
// undefined

//   Actual:
// 10
// undefined
// { value: 5 }
// undefined

// Q4(b) Two of them print undefined. Which two, and why (one reason covers both)?
// b and d Dono functions mein {} function body define karte hain, lekin explicit return statement nahi hai. Isliye JavaScript automatically undefined return karta hai.


// ==================== Q5: expression + callbacks ====================
function runTwice(fn) {
  fn();
  fn();
}
const sayHi = () => console.log("Hi");

runTwice(sayHi);

// console.log(getEnv());
// const getEnv = () => "qa";

runTwice(sayHi());

// Q5(a) Output of runTwice(sayHi);
//   Guess:
//  Hi
//  Hi
//   Actual:
//  Hi
//  Hi

// Q5(b) ⚠️ Guess first, then paste these 2 lines at the VERY BOTTOM of the file, run, then comment them out again:
//     console.log(getEnv());
//     const getEnv = () => "qa";
//   Guess (output or error NAME + why): ReferenceError: JS mein const se declared arrow functions hoist nahi hote
//   Actual: ReferenceError: Cannot access 'getEnv' before initialization
//
// Q5(c) ⚠️ Guess first, then paste this line at the VERY BOTTOM, run, then comment it out again:
//     runTwice(sayHi());
//   Guess (which lines print, in which order, error NAME?) + why: Hi only 1 time and TypeError: fn is not a function
//   Actual: TypeError: Hi and fn is not a function


// ==================== BONUS (optional): pure function ====================
let count = 0;
const nextUserEmail = () => {
  count++;
  return `user${count}@test.com`;
};

// Bonus(a) Is nextUserEmail pure? Why?
// Not Pure, Function directly external variable count ko modify kar raha hai.

// Bonus(b) Write a PURE arrow function buildUserEmail(n) in SHORT form, then:
//     const email3 = buildUserEmail(3);
//     console.log(email3);
//   Expected output (exactly):
//   user3@test.com

const buildUserEmail = (n) => `user${n}@test.com`;
const email3 = buildUserEmail(3);
console.log(email3); //user3@test.com