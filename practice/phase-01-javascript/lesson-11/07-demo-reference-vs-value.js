// Lesson 1.11 - Step 7 DEMO: reference vs value (sirf padho + run karo)

// ---------- Part 1: primitive (number, string, boolean) → VALUE copy ----------
let a = 5;
let b = a;        // a ki VALUE (5) ki copy b mein
b = 10;           // sirf b badla
console.log("1) a =", a, "| b =", b);

let env1 = "dev";
let env2 = env1;
env2 = "prod";
console.log("2) env1 =", env1, "| env2 =", env2);

// ---------- Part 2: object / array → REFERENCE (address) copy ----------
const user1 = { name: "Asha", role: "viewer" };
const user2 = user1;      // object ki copy NAHI, sirf ADDRESS ki copy
user2.role = "admin";     // user2 ke address pe jaake badla
console.log("3) user1 =", user1);
console.log("4) user2 =", user2);
console.log("5) user1 === user2 :", user1 === user2);

// ---------- Part 3: === objects pe ADDRESS compare karta hai, content nahi ----------
const x = { role: "admin" };
const y = { role: "admin" };   // same content, par ALAG object (alag ghar)
console.log("6) x === y         :", x === y);
console.log("7) x === x         :", x === x);
console.log("8) [1] === [1]     :", [1] === [1]);
console.log("9) {} === {}       :", {} === {});
console.log("10) 'a' === 'a'    :", "a" === "a");      // primitive → value compare
console.log("11) x.role === y.role:", x.role === y.role); // andar ki values primitive hain

// ---------- Part 4: 1.10 ka sort trap, ab reason ke saath ----------
const pagePrices = [300, 100, 200];
const expected = pagePrices.sort((p, q) => p - q);   // sort ne WAHI array return kiya
console.log("12) expected === pagePrices :", expected === pagePrices);
console.log("13) pagePrices =", pagePrices);
