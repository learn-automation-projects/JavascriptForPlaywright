// (a) Same test on every browser
const browsers = ["chromium", "firefox", "webkit"];
for (const browser of browsers) {
  console.log(`Running login test on ${browser}`);
}
console.log("All browsers done");

// Array mein 3 browsers hain, isliye loop 3 rounds chalega.
// - Round 1: browser = "chromium" → prints "Running login test on chromium"
// - Round 2: browser = "firefox" → prints "Running login test on firefox"
// - Round 3: browser = "webkit" → prints "Running login test on webkit"
// - Loop complete hone ke baad: All browsers done

// (b) Same check for several users
const users = ["admin@test.com", "guest@test.com"];
for (const email of users) {
  console.log("Logging in as " + email);
}

// (c) Loop + if: count failed requests
const statusCodes = [200, 404, 200, 500];
let failed = 0;
for (const code of statusCodes) {
  if (code !== 200) {
    failed++;
  }
}
console.log("Failed requests: " + failed);

// Round	code	code !== 200	failed
// 1	200	false	0
// 2	404	true	1
// 3	200	false	1
// 4	500	true	2
// Failed requests: 2

//failed ki value har failed request par change (failed++) hoti hai, isliye let use karte hain; const variable ko reassign nahi kar sakte.