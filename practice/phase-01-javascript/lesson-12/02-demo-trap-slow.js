// Lesson 1.12 - Step 2B DEMO (slow): har chhota kadam print karke dekho
// Run: node 02-demo-trap-slow.js

// ===================== Part 1: `?? {}` =====================
const users = [
  { role: "admin", email: "admin@test.com" },
  { role: "viewer", email: "viewer@test.com" },
];

// Kadam 1: find se manager dhoondho
const manager = users.find((u) => u.role === "manager");
console.log("1) manager =", manager);
// 1) manager = undefined

// Kadam 2: agar manager nahi mila, toh khaali box {} le lo
const box = manager ?? {};
console.log("2) box =", box);
// 2) box = {}

// Kadam 3: box kholo, email nikaalo
const { email } = box;
console.log("3) email =", email);
// 3) email = undefined

// Kadam 4: same, bas default bhi lagao
const { email: managerEmail = "no-email" } = box;
console.log("4) managerEmail =", managerEmail);
// 4) managerEmail = no-email

// Compare: jab manager MIL jaata hai
const users2 = [{ role: "manager", email: "mgr@test.com" }];
const realManager = users2.find((u) => u.role === "manager");
const box2 = realManager ?? {}; // { role: "manager", email: "mgr@test.com" }
console.log("5) box2 =", box2); // 5) box2 = { role: 'manager', email: 'mgr@test.com' }
const { email: realEmail = "no-email" } = box2;
console.log("6) realEmail =", realEmail); // 6) realEmail = mgr@test.com

// ===================== Part 2: path pe `= {}` =====================
const config = { retries: 2 }; // "use" box hai hi nahi
console.log("7) config.use =", config.use);

// LAMBA tareeka (yahi kaam `= {}` andar se karta hai)
const useBox = config.use === undefined ? {} : config.use;
console.log("8) useBox =", useBox);
const viewport = useBox.viewport;
console.log("9) viewport =", viewport);

// CHHOTA tareeka (ek line, same result)
const { use: { viewport: vp } = {} } = config;
console.log("10) vp =", vp);

// 7) config.use = undefined
// 8) useBox = {}
// 9) viewport = undefined
// 10) vp = undefined
