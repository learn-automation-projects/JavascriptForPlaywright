// ⚠️ Default export ko { } ke saath import kiya
import { loginPage } from "./a1-login-page-long.js";

console.log(loginPage.url);

// file:///D:/Playwright/practice/phase-01-javascript/lesson-13/05-esm-default/c2-trap-default-with-braces.js:2
// import { loginPage } from "./a1-login-page-long.js";
//          ^^^^^^^^^
// SyntaxError: The requested module './a1-login-page-long.js' does not provide an export named 'loginPage'

// Samjho: 
// { loginPage } ka matlab hai "loginPage naam ka tag dhoondo". 
// Par a1 ne loginPage ko default (bina tag) rakha tha, loginPage naam se nahi. 
// Andar ka variable naam bahar nahi jaata, sirf default jaata hai.