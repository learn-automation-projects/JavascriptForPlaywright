// ============================================================
// Step 6 TASK – ⚠️ Trap: package naam mein typo   Run: node d3-trap-typo.js
// ============================================================

import { faker } from "@faker-js/fakr";

console.log("(d)", faker.person.firstName());

// ------------------------------------------------------------
// (d) "faker" ki jagah "fakr" likh diya (typo). -> ye to bta dia karo kaha pr

//     Pehle yeh batao: error ke message mein "Cannot find module" aayega ya "Cannot find package"? Cannot find package
//     Kyun? (path `./` se shuru hai ya sirf naam hai?)
// "Cannot find package" aayega, kyunki @faker-js/fakr ek package name hai, local path nahi. 
// Import path ./ se start nahi ho raha, isliye Node.js ise node_modules mein package ke roop mein 
// search karega. Package nahi milne par ERR_MODULE_NOT_FOUND error aayega, 
// jisme Cannot find package message hoga.


//     Guess: Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@faker-js/fakr' 
//     Actual: (sirf `Error [...]: ...` wali line copy karo): Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@faker-js/fakr' imported from D:\Playwright\practice\phase-01-javascript\lesson-13\06-packages-builtins\d3-trap-typo.js
//     ✅ / ❌:   ✅ 
// ------------------------------------------------------------
