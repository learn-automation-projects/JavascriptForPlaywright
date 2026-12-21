// (a) Environment → baseURL
const env = "staging"; // usually from process.env.ENV
let baseURL;
switch (env) {
  case "dev":
    baseURL = "http://localhost:3000";
    break;
  case "staging":
    baseURL = "https://staging.example.com";
    break;
  case "prod":
    baseURL = "https://www.example.com";
    break;
  default:
    baseURL = "http://localhost:3000";
}
console.log("baseURL:", baseURL); //"https://staging.example.com"

// (b) ⚠️ Missing break
const browserName = "firefox";
switch (browserName) {
  case "chromium":
    console.log("Chrome settings");
  case "firefox":
    console.log("Firefox settings");
  case "webkit":
    console.log("Safari settings");
  default:
    console.log("Done");
}
//"Firefox settings"

// (c) Two cases, same action
const role = "manager";
switch (role) {
  case "admin":
  case "manager":
    console.log("Can approve orders");
    break;
  case "customer":
    console.log("Can place orders");
    break;
  default:
    console.log("Unknown role");
}
//"Can approve orders"

// (d) ⚠️ Status code read from page text
const statusText = "404";
switch (Number(statusText)) {
  case 404:
    console.log("Not Found page");
    break;
  default:
    console.log("No match!");
}

//"No match!"