// File: practice/phase-01-javascript/lesson-01/hello.js
// Purpose: Prove that Node.js can run JavaScript outside the browser.
// Run:     node practice/phase-01-javascript/lesson-01/hello.js

// 1. console.log prints text to the terminal (in a browser it prints to DevTools console).
console.log('Hello from JavaScript running on Node.js!');

// 2. process is a Node.js-only object. It does NOT exist inside a browser tab.
//    It tells us about the current Node.js process: version, OS, arguments, env vars.
console.log('Node.js version :', process.version);
console.log('Operating system:', process.platform);

// 3. A tiny bit of "programming": store values, compute, decide.
const totalTests = 10;
const passedTests = 8;
const passRate = (passedTests / totalTests) * 100;

console.log(`Pass rate       : ${passRate}%`);

if (passRate === 100) {
  console.log('Status          : ✅ All tests passed');
} else {
  console.log('Status          : ❌ Some tests failed');
}
