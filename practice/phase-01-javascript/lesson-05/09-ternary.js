// (a) CI vs local
const isCI = true;
console.log(isCI ? 1 : 4); // 1

// (b) API status
const statusCode = 404;
console.log(statusCode === 200 ? "PASS" : "FAIL"); // "FAIL"

// (c) singular / plural in a report
const itemCount = 1;
console.log(`${itemCount} ${itemCount === 1 ? "item" : "items"}`);// 1 item

// (d) precedence: what runs first?
console.log(10 + 5 * 2 > 15 ? "big" : "small"); // big

// (e) ⚠️ Trap: brackets vs no brackets
console.log("Workers: " + (isCI ? 1 : 4)); // Workers: 1
console.log("Workers: " + isCI ? 1 : 4); // 1