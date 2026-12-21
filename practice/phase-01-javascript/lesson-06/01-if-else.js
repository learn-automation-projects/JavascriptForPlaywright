// (a) Only if
const statusCode = 200;
if (statusCode === 200) {
  console.log("PASS ✅");
}
console.log("Test finished");

// (b) if / else
const isLoggedIn = false;
if (isLoggedIn) {
  console.log("Show Dashboard");
} else {
  console.log("Show Login page");
}

// (c) Condition without a comparison (truthy/falsy)
const userName = "";
if (userName) {
  console.log("Hello " + userName);
} else {
  console.log("Hello Guest");
}