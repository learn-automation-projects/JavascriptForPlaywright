// (a) ??= on undefined
let timeout;
timeout ??= 30000;
console.log(timeout); // 30000

// (b) ??= when value is 0
let retries = 0;
retries ??= 2;
console.log(retries); // 0

// (c) ||= when value is 0
let retriesOld = 0;
retriesOld ||= 2;
console.log(retriesOld); // 2

// (d) &&= only acts on truthy values
let userName = "Ravi";
userName &&= "Mr. " + userName; 
console.log(userName); // Mr. Ravi

let emptyName = "";
emptyName &&= "Mr. " + emptyName;
console.log(emptyName); // ""

// (e) ⚠️ Trap: const object (think 1.3)
const config = {};
config.timeout ??= 30000; // 30000
console.log(config.timeout); // 30000