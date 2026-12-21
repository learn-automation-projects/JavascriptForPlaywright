// Basic math
console.log(5 / 2); // 2
console.log(2 ** 3); //8

// Remainder (%)
console.log(10 % 3);   // (a) 1
console.log(7 % 2);    // (b) 1
console.log(8 % 2);    // (b) 0

// Precedence
console.log(2 + 3 * 4);    // (c) 14
console.log((2 + 3) * 4);  // (c) 20

// ⚠️ Trap: string with %
console.log("10" % 3);     // (d) 1

// Round-robin: which tester runs test number 7? (testers 0, 1, 2)
const testNumber = 7;
console.log(testNumber % 3);   // (e) 1