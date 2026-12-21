// ⚠️ Folder ka package.json bolta hai "module", par yahan CJS ka `require` likha
console.log("b1 shuru");

const path = require("node:path"); // ← galti yahan: ESM folder mein `require`

console.log(path.basename("tests/login.spec.ts"));
