// run-all.js – "npx playwright test" ki jagah: saari test files chalao
import "./tests/a1-login.spec.js";
import "./tests/a2-signup.spec.js";
import "./tests/c1-cart.spec.js";
/*
📖 Samjho (Step 9A – poora mini framework)

Story: ab tak alag-alag departments dekhe; yeh poori COMPANY ka naksha hai.
Asli Playwright project mein bhi aise hi folders hote hain – har folder ek department, jo apna kaam `export` karta hai.

09-mini-framework\
├── pages\                    ← Page Objects (Step 9B)
├── test-data\users.js        ← test users
├── tests\                    ← test files (*.spec.js)
├── utils\email.js            ← unique email helper (closure)
├── utils\fake-playwright.js  ← NAKLI @playwright/test
├── config.js                 ← settings
└── run-all.js                ← "npx playwright test" ki jagah

Padhne ka order: config.js → test-data\users.js → utils\email.js → utils\fake-playwright.js → tests\a1 → tests\a2 → run-all.js

- run-all.js ROOT mein hai → path `./tests/...` (`../` nahi).
- `import "./x.js";` = sirf file chalao, kuch uthao mat (Step 7).
- Run: cd 09-mini-framework  →  node run-all.js

| Humara mini framework          | Asli Playwright                                          |
|--------------------------------|----------------------------------------------------------|
| utils/fake-playwright.js       | "@playwright/test" package (node_modules)                |
| node run-all.js                | npx playwright test (saari *.spec.ts khud dhoondhta hai) |
| "../config.js" (.js zaroori)   | "../config" (TS mein Playwright handle karta hai)        |
| ({ page }) => {}               | async ({ page }) => {} + await (1.15)                    |
| page.click(...) sirf print     | asli browser mein click                                  |

Import ka pattern bilkul SAME hai – bas async/await aur TypeScript baad mein judenge.
*/
