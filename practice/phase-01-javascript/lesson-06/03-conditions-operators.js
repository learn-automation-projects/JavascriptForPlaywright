// (a) && : role-based access
const role = "admin";
const isActive = true;
if (role === "admin" && isActive) {
  console.log("Open Admin panel");
} else {
  console.log("Access denied");
}
//"Open Admin panel"

// (b) || : skip test on some browsers
const browserName = "webkit";
if (browserName === "firefox" || browserName === "webkit") {
  console.log("Skip test on " + browserName);
} else {
  console.log("Run test on " + browserName);
}
//"Skip test on webkit"

// (c) ⚠️ ! with a value from an environment variable
const isCI = "false"; // came from process.env.CI
if (!isCI) {
  console.log("Local run: show browser window");
} else {
  console.log("CI run: headless");
}
// "CI run: headless"

// (d) ?. inside a condition: API sent an empty body
const response = {};
if (response.user.role === "admin") {
  console.log("Admin user");
} else {
  console.log("Not admin / no user");
}
// "Not admin / no user"