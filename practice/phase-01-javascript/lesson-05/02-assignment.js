// Retry counter
let attempt = 0;
attempt += 1; // 1
attempt += 1; // 2
console.log(attempt);   // (a) 2

attempt++;
console.log(attempt);   // (b) 3

// Building a log message (+= on a string)
let message = "Login";
message += " passed";
console.log(message);   // (c) "Login passed"

// ⚠️ Trap 1: count came from the page as text
let count = "2";
count += 1;
console.log(count);     // (d) 21

// ⚠️ Trap 2: const
const maxRetries = 3;
maxRetries += 1;        // (e) TypeError
console.log(maxRetries);