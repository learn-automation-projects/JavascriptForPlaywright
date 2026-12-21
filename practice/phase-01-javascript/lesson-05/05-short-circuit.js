// || returns the first truthy value
console.log("Ravi" || "Guest");   // (a) "Ravi"
console.log("" || "Guest");       // (a) "Guest"

// && returns the first falsy value (or the last one)
console.log("Ravi" && "Welcome"); // (b) "Welcome"
console.log(null && "Welcome");   // (b) null

// Short-circuit: does the right side even run?
false && console.log("A: right side ran"); // false
true && console.log("B: right side ran"); // "B: right side ran"
true || console.log("C: right side ran"); // true
false || console.log("D: right side ran"); // "D: right side ran"

// ⚠️ Trap: config default where 0 is a valid value
const retriesFromConfig = 0;   // user wants NO retries
const retries = retriesFromConfig || 2;
console.log(retries);          // (d) // 0