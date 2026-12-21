// Lesson 1.11 - Step 9 DEMO: content kaise compare karein? (sirf padho + run karo)

// ---------- Part 1: simple array (numbers/strings) → join() ----------
const pagePrices = [100, 200, 300];
const expected = [100, 200, 300];
console.log("1) pagePrices === expected       :", pagePrices === expected);   // 2 ghar
console.log("2) pagePrices.join()             :", pagePrices.join());        // array → TEXT
console.log("3) join() === join()             :", pagePrices.join() === expected.join());

// ⚠️ join ki kamzori: type aur comma kho jaate hain
console.log("4) [1, 2].join() === ['1', '2'].join():", [1, 2].join() === ["1", "2"].join());
console.log("5) ['1,2'].join() === [1, 2].join()   :", ["1,2"].join() === [1, 2].join());

// ---------- Part 2: object → JSON.stringify (preview, 1.18 mein detail) ----------
const actualUser = { name: "Asha", role: "admin" };
const expectedUser = { name: "Asha", role: "admin" };
console.log("6) actualUser === expectedUser :", actualUser === expectedUser);
console.log("7) JSON.stringify(actualUser)  :", JSON.stringify(actualUser));   // object → TEXT
console.log("8) stringify === stringify     :", JSON.stringify(actualUser) === JSON.stringify(expectedUser));

// ⚠️ stringify ki kamzori: key ka ORDER badla toh text badal gaya
const sameButOtherOrder = { role: "admin", name: "Asha" };
console.log("9) JSON.stringify(otherOrder)  :", JSON.stringify(sameButOtherOrder));
console.log("10) stringify === stringify    :", JSON.stringify(actualUser) === JSON.stringify(sameButOtherOrder));

// ---------- Part 3: "deep equal" → andar tak har value compare (Playwright ka toEqual jaisa) ----------
const { isDeepStrictEqual } = require("node:util");   // Node ka built-in tool (bas demo ke liye)
console.log("11) deepEqual(actualUser, expectedUser)     :", isDeepStrictEqual(actualUser, expectedUser));
console.log("12) deepEqual(actualUser, otherOrder)       :", isDeepStrictEqual(actualUser, sameButOtherOrder));
console.log("13) deepEqual([1, 2], ['1', '2'])           :", isDeepStrictEqual([1, 2], ["1", "2"]));
console.log("14) deepEqual(nested same)                  :",
  isDeepStrictEqual({ user: { tags: ["smoke"] } }, { user: { tags: ["smoke"] } }));
