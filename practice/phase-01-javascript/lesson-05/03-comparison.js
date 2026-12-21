console.log(5 > 3);       // (a) true
console.log(5 >= 5);      // (b) true
console.log(5 > 5);       // (b) false
console.log("5" !== 5);   // (c) true

// ⚠️ Trap: both sides are strings
console.log("10" > "9");  // (d) false

// One side is a number
console.log("10" > 9);    // (e) true

// Real case: prices read from the page
const cheapText = "999";
const costlyText = "1299";
console.log(costlyText > cheapText);                  // (f) false
console.log(Number(costlyText) > Number(cheapText));  // (f) true