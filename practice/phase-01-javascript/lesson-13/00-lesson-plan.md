# Lesson 1.13 – Lesson Plan (kya seekhenge)

> **Topic:** Modules – CommonJS (`require` / `module.exports`) vs ES Modules (`import` / `export`), named vs default export, `package.json` `"type"`
> **Folder:** `practice/phase-01-javascript/lesson-13/` · har step ka apna **sub-folder** (jaise `02-cjs-basics\`)
> **Run:** pehle us sub-folder mein `cd` karo, phir `node <file>` (modules **relative path** aur sabse paas wale `package.json` pe chalte hain)
> **Flow har step mein:** demo → doubts → task (Guess / Actual / ✅ / Why) → review → doubts

🏢 **Ek line mein poora lesson:** ek company hai, har **file ek department** hai.
- Har department ka saamaan **uske andar** rehta hai (apna scope).
- Bahar sirf wahi jaata hai jo department **`export`** kare (counter pe rakhe).
- Doosra department **`require` / `import`** karke counter se maangta hai.
- **CommonJS** = purana form (`require`), **ES Modules** = naya form (`import`). `package.json` ka **`"type"`** batata hai company kaunsa form use karti hai.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice folder |
|---|---|---|---|---|
| 1 | Modules kyun? | Ek badi file vs kai files; har file ka apna scope, variable doosri file mein **leak nahi** hota | `tests/`, `pages/`, `utils/`, `test-data/` alag-alag files | `01-why-modules\` |
| 2 | CommonJS basics | `module.exports = { ... }`, `require("./math")`, `require` object deta hai → destructure (LONG → SHORT) | Purane JS projects, `playwright.config.js` (CJS wala) | `02-cjs-basics\` |
| 3 | CommonJS: `exports.x` + trap + paths | `exports.add = ...` shorthand, `exports = {}` trap, `./` vs `../`, default `"type": "commonjs"` (1.2 wala) | Helper files ek folder upar se laana (`../utils/...`) | `03-cjs-exports-paths\` |
| 4 | ES Modules: named export | `"type": "module"`, `export const`, `import { a } from "./math.js"` (`.js` **zaroori**), `as`, `import * as` | `import { test, expect } from "@playwright/test"` | `04-esm-named\` |
| 5 | ES Modules: default export | `export default`, koi bhi naam se import, default + named mix, named kyun better | Page object / config export karna | `05-esm-default\` |
| 6 | Packages vs local files | `"@faker-js/faker"` (bina `./` = `node_modules`) vs `"./file.js"`, built-ins `node:fs`, `node:path` | `import { faker } ...` test data, `node:path` config mein | `06-packages-builtins\` |
| 7 | Module ek hi baar chalta hai (cache) | Do baar import = **same object**; shared state sab files mein shared (1.11 reference) | Config / singleton, shared data se flaky tests | `07-module-cache\` |
| 8 | Common errors (traps) | `Cannot use import statement outside a module`, `require is not defined`, `ERR_MODULE_NOT_FOUND`, `does not provide an export named`, `__dirname` in ESM | Framework setup ke time ye errors sabse pehle aate hain | `08-errors\` |
| 9 | Playwright connection: mini framework | `config.js`, `test-data/`, `utils/`, `pages/`, `tests/login.spec.js` + barrel `index.js` | Asli Playwright TS project ka structure | `09-mini-framework\` |
| – | Revision (Playwright examples) | Har concept ek framework scenario mein | Poora framework feel | `10-revision\` |
| – | Knowledge check | 5 sawaal + optional bonus | – | `11-knowledgeCheck\` |

> Demo files mein naam `demo-*.js` hoga (main chalaunga, aap dekhoge). Task files step ke folder mein.

**Coming later (abhi nahi):** error handling `try/catch` (1.14) · promises/`async` (1.15) · classes (1.19) · TypeScript modules + `.d.ts` (2.17)

---

## ✅ Checklist (step complete hone par tick karo)
- [x] Step 1 – Modules kyun? (file = department, apna scope)
- [x] Step 2 – CommonJS basics (`module.exports`, `require`)
- [x] Step 3 – CommonJS: `exports.x`, `exports = {}` trap, `./` vs `../`
- [x] Step 4 – ES Modules: named export / import
- [x] Step 5 – ES Modules: default export
- [x] Step 6 – Packages vs local files, `node:` built-ins
- [x] Step 7 – Module cache (ek hi baar chalta hai)
- [x] Step 8 – Common errors (traps)
- [x] Step 9 – Mini framework (Playwright connection)
- [x] Revision file
- [x] Knowledge check + review (3.75/5 + Bonus ✅)
- [x] Notes file `lessons/lesson-1.13-modules.md`
