# Lesson 1.1 – Lesson Plan (kya seekhenge)

> **Topic:** Programming, JavaScript, Node.js aur TypeScript
> **Folder:** `practice/phase-01-javascript/lesson-01/` · Run: `node <file>` (`D:\Playwright` se poora path)
> **Notes:** [lesson-1.1-programming-js-node-typescript.md](../../../lessons/lesson-1.1-programming-js-node-typescript.md) · **Score:** 4.5/5 ✅

🏠 **Ek line mein poora lesson:** JavaScript ek **insaan** hai jo do **gharon** mein reh sakta hai: **Browser** (`document`, `window`) aur **Node.js** (`process`, `fs`). **TypeScript** uska spell-checker hai jo likhte waqt galti pakadta hai.

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice file |
|---|---|---|---|---|
| 1 | Programming kya hai | Step-by-step instructions, sahi order mein; test = steps + **verify** (assertion) | Har test: action → `expect(...)` | – (Gmail login steps likhe) |
| 2 | JS, V8, Browser vs Node.js | Language vs runtime ("insaan aur ghar") | Test code **Node.js** mein chalta hai, browser ko remote control karta hai | – |
| 3 | Browser Console + Node REPL | F12 Console vs `node` prompt; `process` / `document` kahan milte hain | `page.evaluate()` ke andar browser wala code | – |
| 4 | Pehli `.js` file + errors padhna | `node <path>`, `MODULE_NOT_FOUND`, stack trace mein **apni file:line** | Failed test ka stack trace padhna | `first.js`, `hello.js` |
| 5 | TypeScript kyun | Likhte waqt galti pakadna; **types runtime pe nahi hote** | `.spec.ts` files, CI mein `npx tsc --noEmit` | `typo.js`, `typo.ts` |
| 6 | Pehla khud ka program | `const`, `process`, template literal, error pe program ruk jaata hai | – | `about-me.js` |
| – | Knowledge check | 5 sawaal | – | (chat mein) |

**Coming later:** npm + `package.json` (1.2) · variables detail (1.3)

---

## ✅ Checklist
- [x] Step 1 – Programming kya hai (chai + Gmail login)
- [x] Step 2 – JavaScript, V8, Browser vs Node.js
- [x] Step 3 – Browser Console aur Node REPL
- [x] Step 4 – Pehli `.js` file + error padhna (golden rule)
- [x] Step 5 – TypeScript: likhte waqt check, runtime pe types nahi
- [x] Step 6 – `about-me.js`
- [x] Knowledge check + review
- [x] Notes file `lessons/lesson-1.1-programming-js-node-typescript.md`
