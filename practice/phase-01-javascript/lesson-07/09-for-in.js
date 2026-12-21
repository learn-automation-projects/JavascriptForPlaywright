// (a) Read config keys
const config = {
  baseURL: "https://staging.example.com",
  timeout: 30000,
  retries: 2,
};
for (const key in config) {
  console.log(key + " = " + config[key]);
}

// (b) ⚠️ for..in on an ARRAY
const browsers = ["chromium", "firefox", "webkit"];
for (const x in browsers) {
  console.log(x, typeof x, x + 1); // 0 string 01
  console.log(x + " = " + browsers[x]); // 0 = chromium
}

// (c) ⚠️ for..of on an OBJECT
for (const item of config) {
  console.log(item);
}

// baseURL = https://staging.example.com
// timeout = 30000
// retries = 2

// 0 string 01
// 0 = chromium
// 1 string 11
// 1 = firefox
// 2 string 21
// 2 = webkit
// D:\Playwright\practice\phase-01-javascript\lesson-07\09-for-in.js:19
// for (const item of config) {
//                    ^

// TypeError: config is not iterable
//     at Object.<anonymous> (D:\Playwright\practice\phase-01-javascript\lesson-07\09-for-in.js:19:20)
//     at Module._compile (node:internal/modules/cjs/loader:1198:14)
//     at Object.Module._extensions..js (node:internal/modules/cjs/loader:1252:10)
//     at Module.load (node:internal/modules/cjs/loader:1076:32)
//     at Function.Module._load (node:internal/modules/cjs/loader:911:12)
//     at Function.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:81:12)
//     at node:internal/main/run_main_module:22:47