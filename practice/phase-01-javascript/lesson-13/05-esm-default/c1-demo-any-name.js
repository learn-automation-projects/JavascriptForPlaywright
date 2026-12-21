// Default import ka naam kuch bhi rakh lo – koi error nahi
import loginPage from "./a1-login-page-long.js";
import loginPge from "./a1-login-page-long.js"; // typo!
import xyz from "./a1-login-page-long.js";

console.log(loginPage.url, loginPge.url, xyz.url);
console.log("same object?", loginPage === xyz);

// /login /login /login
// same object? true

// Teen alag naam (ek mein typo bhi), aur koi error nahi. Teeno same object hain. (Ek hi file se aaya to same object kyun hai, yeh Step 7 mein aayega.)
// Named import mein typo hota to ESM turant SyntaxError deta (Step 4 ka (e)). Default mein yeh suraksha nahi hai.