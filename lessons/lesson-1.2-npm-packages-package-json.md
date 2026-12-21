# Lesson 1.2 – npm, Packages aur package.json

> Phase 1A · Completed: 2026-11-14 · Practice files: `practice/phase-01-javascript/lesson-02/`

---

## 1. npm, Package, Registry
| Phone | JavaScript |
|---|---|
| App | **Package**: reusable code/library (`@playwright/test`, `@faker-js/faker`) |
| Play Store | **npm Registry**: online store jahan packages rakhe hain |
| Play Store app | **npm**: Node ke saath aata hai, packages install/manage karta hai |

```bash
npm view @playwright/test version   # 1.65.1
npm view @playwright/test engines   # { node: '>=20' } → Node 26 compatible
```

## 2. Semantic Versioning: `MAJOR.MINOR.PATCH`
| Hissa | Kab badhta hai |
|---|---|
| **MAJOR** | Bada badlaav, purana code **toot sakta** hai |
| **MINOR** | Nayi features, purana code chalta hai |
| **PATCH** | Sirf bug fixes |

`^10.6.0` → `10.6.1` ✅ `10.9.0` ✅ `11.0.0` ❌ (major kabhi nahi badalta)

## 3. `package.json`
Project ki pehchaan file. `npm init -y` se banti hai (`-y` = saare default jawab).

| Field | Matlab |
|---|---|
| `name` | Project ka naam (small letters, bina space) |
| `version` | Project ka version |
| `main` | Jab koi doosra project ise **library** ki tarah use kare. Test project ke liye kaam ka nahi |
| `scripts` | Shortcut commands |
| `type` | `commonjs` (`require`) ya `module` (`import`), Lesson 1.13 mein detail |
| `dependencies` / `devDependencies` | Kaun se packages chahiye |

## 4. Scripts
```json
"scripts": {
  "test": "echo \"Error: no test specified\" && exit 1",
  "hello": "node hello.js"
}
```
- `npm test`, `npm start` = built-in shortcuts
- Baaki sab: `npm run hello` (taaki npm ki apni commands jaise `install` se clash na ho)
- `npm run` (akela) = saari scripts ki list
- Real project: `"test": "playwright test"`

## 5. Exit codes
| Code | Matlab |
|---|---|
| `0` | ✅ Success |
| `1` (non-zero) | ❌ Fail |

CI report nahi padhti, sirf **exit code** dekhti hai. VS Code terminal: 🔵 = 0, 🔴⊗ = fail.

## 6. Package install
```bash
npm install @faker-js/faker
```
| Kya bana | Kaam | Git commit? |
|---|---|---|
| `package.json` → `dependencies` | Range: "10.x chahiye" | ✅ Haan |
| `package-lock.json` | **Exact** version (`10.6.0`) + integrity. Haath se edit mat karo | ✅ Haan |
| `node_modules/` | Asli code (bada folder) | ❌ **Kabhi nahi** |

- `node_modules` delete ho gaya → `npm install` (bina package naam ke, `package.json` padh ke sab install)
- `Cannot find module 'xyz'` (package) → 90% baar fix: `npm install`
- Same `MODULE_NOT_FOUND`, alag wajah: **file path galat** (1.1) vs **package missing** (1.2). Poora message padho.
- `found 0 vulnerabilities` = npm ka security check

## 7. Faker: fake test data
```js
const { faker } = require("@faker-js/faker");
faker.seed(123);                              // same seed = same data (reproducible)
console.log(faker.person.fullName());
console.log(faker.internet.exampleEmail());   // example.com: kisi asli insaan ko email nahi jaayega
```
| Fayda | Nuksaan |
|---|---|
| Har run naya user, "email already exists" nahi | Search ke liye data pehle **banana** padta hai |
| | Bug reproduce mushkil (solution: seed log karo) |
| | Random ≠ unique (solution: timestamp jodo, Phase 5) |
| | `faker.internet.email()` asli domains deta hai (gmail/yahoo) |

## 8. `npm install` vs `npm ci`
| Kahan | Command | Kyun |
|---|---|---|
| Laptop | `npm install` | Development, naye packages add karna |
| CI | `npm ci` | Sirf lock file se exact versions, clean install, mismatch pe fail |

## 9. `dependencies` vs `devDependencies`
| Type | Matlab | Install |
|---|---|---|
| `dependencies` | App chalne ke liye | `npm install <pkg>` |
| `devDependencies` | Sirf development/testing | `npm install --save-dev <pkg>` (`-D`) |

Automation project: `@playwright/test`, `typescript`, `@faker-js/faker` → **devDependencies**.

## 10. `npx` aur `.nvmrc`
```bash
npx tsc --version                       # project ke node_modules se command chalao
npx tsc --noEmit ../lesson-01/typo.ts   # error TS2339 (same as VS Code hover ts(2339))
```
- `typo.ts:3:27` = file : line : column
- CI: `tsc` error → exit code 1 → pipeline red → tests nahi chalte
- `.nvmrc` file mein `26` → team `nvm use` chalaye to sab same Node version pe

---

## ✅ Final Knowledge Check: Questions & Answers

**Q1. npm, package aur npm Registry kya hain?**
- npm: App Store jaisa tool jo packages install/manage karta hai.
- Package: Reusable code/library, jaise `@playwright/test`.
- npm Registry: Online store jahan packages available hote hain.

**Q2. `package.json` vs `package-lock.json`? Git mein commit?**
- `package.json`: Project dependencies (version range) aur configuration batata hai.
- `package-lock.json`: Exact installed dependency versions lock karta hai.
- Dono Git mein commit karne chahiye.

**Q3. `node_modules` commit kyun nahi karte? Delete ho jaaye to?**
- Bahut bada folder hota hai, aur repository ka size bekaar mein badhta hai.
- `package.json` + `package-lock.json` se dobara install ho sakta hai.
- Delete ho gaya → `npm install`.

**Q4. `dependencies` vs `devDependencies`? `@playwright/test` kahan?**
- `dependencies`: Production/app chalne ke liye packages.
- `devDependencies`: Development/testing tools.
- `@playwright/test` → **devDependencies** (`npm install --save-dev @playwright/test`).

**Q5. Colleague ka project, `npm test` → `Cannot find module '@playwright/test'`.**
- **(a) Problem:** Playwright package install nahi hai / `node_modules` missing hai.
- **(b) Fix (laptop):** `npm install`
- **(c) CI mein:** `npm ci`: `package-lock.json` ke exact versions install karta hai, reproducible installation deta hai, aur existing `node_modules` clean karke install karta hai.

**Bonus. `^10.6.0` ka matlab? `11.0.0` install hoga?**
`^` = compatible minor aur patch updates allowed. `11.0.0` **nahi** hoga, major version kabhi nahi badalta.