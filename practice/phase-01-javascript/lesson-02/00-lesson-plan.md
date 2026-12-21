# Lesson 1.2 – Lesson Plan (kya seekhenge)

> **Topic:** npm, packages, `package.json`, lock file, `devDependencies`, `npx`, `.nvmrc`
> **Folder:** `practice/phase-01-javascript/lesson-02/` · Run: is folder mein `cd` karke `node <file>` / `npm run <script>`
> **Notes:** [lesson-1.2-npm-packages-package-json.md](../../../lessons/lesson-1.2-npm-packages-package-json.md) · **Score:** 4.5/5 ✅

📱 **Ek line mein poora lesson:** **npm Registry** = Play Store, **package** = app, **`npm`** = Play Store app jo install karta hai, **`package.json`** = "installed apps" ki list.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | npm, package, registry + `package.json` | `npm view`, semver `MAJOR.MINOR.PATCH`, `npm init -y`, har field ka matlab | `@playwright/test` version + Node `>=20` check | `package.json` |
| 2 | Scripts + exit codes | `npm test` vs `npm run hello`; `0` = pass, `1` = fail | `"test": "playwright test"`, CI exit code dekhta hai | `hello.js` |
| 3 | Pehla package install | `dependencies`, `node_modules`, `package-lock.json`, `^` ka matlab | Faker se unique test data | `fake-user.js` |
| 4 | Seed + `node_modules` dobara banana | `faker.seed()`, `exampleEmail()`, `npm install` bina naam ke, `npm ci` | CI mein `npm ci`, reproducible data | `fake-user.js` |
| 5 | `devDependencies`, `npx`, `.nvmrc` | `--save-dev`, `npx tsc --noEmit`, Node version fix | Playwright/TS devDependencies, CI type-check | `.nvmrc` |
| – | Knowledge check | 5 sawaal + bonus | – | (chat mein) |

**Coming later:** variables detail (1.3) · `"type": "commonjs"` vs modules (1.13)

---

## ✅ Checklist
- [x] Step 1 – npm, package, registry + `package.json`
- [x] Step 2 – Scripts + exit codes
- [x] Step 3 – Package install (`node_modules`, lock file)
- [x] Step 4 – Seed, delete + reinstall, `npm ci`
- [x] Step 5 – `devDependencies`, `npx`, `.nvmrc`
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.2-npm-packages-package-json.md`
