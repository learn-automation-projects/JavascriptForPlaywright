// Lesson 1.11 - Step 11 DEMO: structuredClone (deep copy) + Object.freeze (sirf padho + run karo)

// ---------- Part 1: structuredClone → har level pe NAYA object ----------
const defaultConfig = { browser: "chromium", viewport: { width: 1280, height: 720 }, tags: ["smoke"] };

const shallow = { ...defaultConfig };
const deep = structuredClone(defaultConfig);

deep.viewport.width = 375;     // nested object badla
deep.tags.push("mobile");      // nested array badla
console.log("1) defaultConfig =", defaultConfig);   // original safe
console.log("2) deep          =", deep);
console.log("3) shallow.viewport === defaultConfig.viewport :", shallow.viewport === defaultConfig.viewport);
console.log("4) deep.viewport    === defaultConfig.viewport :", deep.viewport === defaultConfig.viewport);


// 1) defaultConfig = {
//   browser: 'chromium',
//   viewport: { width: 1280, height: 720 },
//   tags: [ 'smoke' ]
// }
// 2) deep          = {
//   browser: 'chromium',
//   viewport: { width: 375, height: 720 },
//   tags: [ 'smoke', 'mobile' ]
// }
// 3) shallow.viewport === defaultConfig.viewport : true
// 4) deep.viewport    === defaultConfig.viewport : false


// ---------- Part 2: Object.freeze → object ko lock karo ----------
const testData = Object.freeze({ role: "viewer", login: { email: "qa@test.com" } });

testData.role = "admin";            // ⚠️ chupchaap IGNORE (error nahi aaya)
testData.newKey = 123;              // add bhi ignore
delete testData.role;               // delete bhi ignore
console.log("5) testData =", testData);
console.log("6) Object.isFrozen(testData) :", Object.isFrozen(testData));

// freeze bhi SHALLOW hai: andar ka object lock nahi hua
testData.login.email = "hacked@test.com";
console.log("7) testData.login =", testData.login);

// 5) testData = { role: 'viewer', login: { email: 'qa@test.com' } }
// 6) Object.isFrozen(testData) : true
// 7) testData.login = { email: 'hacked@test.com' }

// ---------- Part 3: ⚠️ structuredClone function copy nahi kar sakta ----------
const loginPage = {
  url: "/login",
  open() { return "Opening " + this.url; },
};
const pageCopy = structuredClone(loginPage);   // ⚠️ error (isliye last)
console.log("8) never printed", pageCopy);

// DOMException [DataCloneError]: open() { return "Opening " + this.url; } could not be cloned.

// Nested data ki poori alag copy chahiye → structuredClone(obj) (deep copy).
// structuredClone functions copy nahi karta → DataCloneError.
// Object.freeze → pehli level lock (badlav chupchaap ignore). Yeh bhi shallow hai, nested khula rehta hai.