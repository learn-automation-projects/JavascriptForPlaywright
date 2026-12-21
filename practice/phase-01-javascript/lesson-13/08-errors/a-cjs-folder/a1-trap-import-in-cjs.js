// ⚠️ Folder ka package.json bolta hai "commonjs", par yahan ESM ka `import` likha
console.log("a1 shuru");

import path from "node:path"; // ← galti yahan: CJS folder mein `import`

console.log(path.basename("tests/login.spec.ts"));
