// Default import: { } NAHI lagte, aur naam aap khud rakhte ho
import loginPage from "./a1-login-page-long.js";
import LP from "./a2-login-page-short.js";

console.log("V1:", loginPage.url, loginPage.fill("qa@test.com"));
console.log("V2:", LP.url, LP.fill("qa@test.com"));
