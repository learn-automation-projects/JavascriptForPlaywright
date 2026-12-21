// ⚠️ Package jo is folder mein INSTALL hi nahi hua
import { test } from "@playwright/test";

console.log(typeof test);


// node:internal/modules/package_json_reader:343
//   throw new ERR_MODULE_NOT_FOUND(packageName, fileURLToPath(base), null);
//         ^

// Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@playwright/test' imported from D:\Playwright\practice\phase-01-javascript\lesson-13\06-packages-builtins\b1-trap-not-installed.js
//   code: 'ERR_MODULE_NOT_FOUND'
// }

// Samjho:

// Message mein Cannot find package hai, Step 4 ki tarah Cannot find module nahi. Matlab Node ne node_modules\ mein dekha aur @playwright/test mila hi nahi.
// 🎯 Naya Playwright project clone karke npx playwright test chalao aur yeh error aaye, to fix hai npm install. Isse package.json ki saari dependencies node_modules\ mein aa jaati hain (1.2).