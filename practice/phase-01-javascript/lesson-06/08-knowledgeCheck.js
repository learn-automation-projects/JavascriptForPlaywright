const duration = 90; // test duration in seconds

if (duration >= 10) {
  console.log("Slow test 🐢");
} else if (duration >= 60) {
  console.log("Timeout risk 🚨");
} else {
  console.log("Fast test ⚡");
}

// (a) Kya print hoga?: Slow test 🐢
// (b) Code likho: chain ko theek karo taaki 90 → Timeout risk 🚨 aaye (numbers 10 aur 60 mat badlo).
if (duration >= 60) {
    console.log("Timeout risk 🚨");
} else if (duration >= 10) {
    console.log("Slow test 🐢");
} else {
    console.log("Fast test ⚡");
}
// (c) Aapke fix ke baad duration = 5 → kya print hoga?: "Fast test ⚡"

//******************************************************************************************/
const headless = "false"; // from process.env.HEADLESS
if (headless) {
  console.log("Headless mode");
} else {
  console.log("Show browser");
}

// "Headless mode"

const total = "20";
if (total > "3") {
  console.log("Big");
} else {
  console.log("Small");
}
// Small

const statusCode = 500;
if (statusCode = 200) {
  console.log("OK");
}
// error aayega TypeError> cannot reassign value to const variable

//***********************************************************************************************/
const env = "prod";
switch (env) {
  case "dev":
    console.log("Local");
  case "prod":
    console.log("Live site");
  case "staging":
    console.log("Test site");
    break;
  default:
    console.log("Unknown");
}

// (a) ⚠️ env = "prod" → saari printed lines likho. //"Live site", "Test site"
// (b) env = "qa" hota to kya print hota?: "Unknown"

const port = "8080";
switch (port) {
  case 8080:
    console.log("Default port");
    break;
  default:
    console.log("No match");
}

//"No match"

//************************************************************************************************/
function checkUser(user) {
  if (!user) {
    console.log("No user");
    return;
  }
  if (!user.email) {
    console.log("Email missing");
    return;
  }
  console.log("Welcome " + user.email);
}

// (a) checkUser(undefined); → kya print hoga?: // "No user"
// (b) checkUser({ name: "Ravi" }); → kya print hoga? //"Email missing"
// (c) checkUser({ email: "ravi@test.com" }); → kya print hoga? // Welcome: ravi@test.com
// (d) ⚠️ Doosre guard (!user.email wale) se return; hata diya. Ab checkUser({ name: "Ravi" }); →
//  kya print hoga? (Ek se zyada line ho sakti hain.): "Email missing" and "Welcome undefined"

//*********************************************************************************************/
// (a)
const isMobile = true;
const width = isMobile ? 375 : 1280;
console.log("Width:", width);

// (b)
const cartText = "3";
const itemCount = Number(cartText);

if(itemCount === 0) {
    console.log("Cart is empty");
} else {
    console.log("Cart has items");
}

// (c)
// (i) role = "admin" / "customer" / "guest" > switch use karenge kuki strictly match kar sakte hai
// (ii) API response time: < 200ms fast, < 1000ms ok, warna slow// else if use karenge

//*******************************************************************************************/
const passRate = 75;
const label = passRate >= 90 ? "Release" : passRate >= 70 ? "Review" : "Block";

// (a) label kya hoga? // "Review"
// (b) Code likho: isi nested ternary ko if / else if / else mein likho, aur result label naam ke variable mein rakho.

let result = "Block";

if(passRate >= 90) {
    result = "Release"
    console.log(result);
} else if(passRate >= 70) {
    result = "Review"
    console.log(result); 
} else {
    console.log(result);
}
// (c) (b) mein aapne const use kiya ya let? Kyun? (Ek line.): let me kuki value reassign ho rahi hai const me na hoti
