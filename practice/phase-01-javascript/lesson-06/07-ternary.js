// (a) 2 options → value → const ✅
const isCI = true;
const workers = isCI ? 1 : 4;
console.log("Workers:", workers); // "Workers: 1"

// (b) Same idea with if/else → needs let
const retriesNew = isCI ? 2 : 0;
console.log("Retries:", retriesNew);

let retries;
if (isCI) {
  retries = 2;
} else {
  retries = 0;
}
console.log("Retries:", retries); //"Retries: 2"

// (c) ❌ Nested ternary
const status = 302;
const category = status >= 500 ? "Server error" : status >= 400 ? "Client error" : status >= 300 ? "Redirect" : "Success";
console.log("Category:", category); //"Category: Redirect"

// (d) ❌ Ternary used for actions, not for a value
const testPassed = false;
testPassed ? console.log("Upload report") : console.log("Take screenshot"); //"Take screenshot"

if (testPassed) {
  console.log("Upload report");
} else {
  console.log("Take screenshot");
}