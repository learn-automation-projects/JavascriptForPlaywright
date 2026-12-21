# Lesson 1.1 – Programming, JavaScript, Node.js aur TypeScript

> Phase 1A · Completed: 2026-11-14 · Practice files: `practice/phase-01-javascript/lesson-01/`

---

## 1. Programming kya hai?
Computer ko **step-by-step instructions** dena, **sahi order mein**. Computer "bhola" hai: sirf wahi karta hai jo bola jaaye.

**Automation** = manual test steps (browser kholo → email daalo → login dabao → **verify karo**) ko program mein likhna.
> Bina **assertion (verify step)** ke test kabhi fail nahi hota, isliye woh test nahi, sirf script hai.

## 2. JavaScript, V8, Browser vs Node.js
| Term | Matlab |
|---|---|
| **JavaScript** | Programming language (insaan) |
| **V8** | JS engine jo code ko machine language mein badal ke chalata hai (Chrome + Node.js) |
| **Browser** | Ghar 1: JS ko `document`, `window` deta hai |
| **Node.js** | Ghar 2: browser ke bahar JS chalata hai, `process`, `fs` deta hai |

> JavaScript ka **Java se koi relation nahi** hai.

## 3. Browser Console aur Node REPL
- Browser: **F12 → Console**
- Node: terminal mein `node` → `>` prompt → `.exit` se bahar

| Line | Browser | Node.js |
|---|---|---|
| `console.log("Hi")` | ✅ | ✅ |
| `process.version` | ❌ ReferenceError | ✅ |
| `document.title` | ✅ | ❌ ReferenceError |

> Console mein `console.log` ke baad grey `undefined` error nahi hai. `console.log` koi value return nahi karta.

## 4. Errors padhna
```
Error: Cannot find module '...\lesson-1\first.js'    ← 1. Message: kya hua
    at ... (node:internal/...)                        ← Node ka code: ignore
  code: 'MODULE_NOT_FOUND'                            ← 2. Code: Google karo
```
- **ReferenceError** = jo cheez exist nahi karti uska naam liya
- **Golden rule:** stack trace mein **apni file ka naam + line number** dhoondo (jaise `about-me.js:16:13`)
- Error aate hi program **wahin ruk jaata hai**, aage ki lines nahi chalti
- File edit karne ke baad **dobara run** karo, warna line number purane code ka hoga

## 5. `.js` file banana aur chalana
```js
// practice/phase-01-javascript/lesson-01/first.js
console.log("Node version:", process.version);
```
```bash
node practice/phase-01-javascript/lesson-01/first.js
```
> **Ctrl + S** zaroor dabao. Unsaved file = koi output nahi.

## 6. Terminal basics
- Prompt `PS D:\Playwright>` batata hai ki aap **kis folder** mein ho
- Path hamesha current folder ke hisaab se chalta hai
- Galat folder ho to: `cd D:\Playwright`

## 7. TypeScript
- TypeScript = **JavaScript + types**
- Galti **likhte waqt** pakadta hai (VS Code mein laal line), JavaScript galti nahi batata (silent bug: `undefined`)
- **Types runtime pe exist nahi karte.** Node/Playwright types hata ke chala dete hain, check nahi karte
- Analogy: spell-checker laal line dikhata hai, printer phir bhi galat spelling chhaap deta hai

```ts
const user = { name: "Shubham", role: "QA Engineer" };
console.log(user.nmae); // TS: Property 'nmae' does not exist... | Runtime: undefined
```

## 8. Template literals
```js
const myName = "Shubham Gupta";
console.log(`My name is ${myName}`);
```
Backticks `` ` `` + `${}` se variable text ke andar daalte hain.

## 9. Node versions
| Type | Versions | Use |
|---|---|---|
| **LTS** | Even numbers (22, 24, 26) | ✅ Company projects |
| Current | Har naya version, shuru ke ~6 mahine | Try karne ke liye |
| Odd | 23, 25, 27 | Kabhi LTS nahi |

`process.platform` → Windows pe hamesha `win32` (64-bit pe bhi). 32/64-bit ke liye `process.arch` → `x64`.

## 10. CI mein type-check
Playwright type errors check nahi karta, isliye CI mein tests se pehle:
```bash
npx tsc --noEmit
```
Type error mila → pipeline wahin fail → tests chalte hi nahi.

---

## ✅ Final Knowledge Check: Questions & Answers

**Q1. JavaScript aur Node.js mein kya fark hai?**
JavaScript ek programming language hai (insaan). Node.js ek runtime environment hai jahan JavaScript browser ke bahar chalti hai (ghar).

**Q2. V8 kya hai aur kahan use hota hai?**
V8 ek JavaScript engine hai jo JS code execute karta hai. Chrome aur Node.js dono mein use hota hai.

**Q3. TypeScript ke types runtime pe exist karte hain?**
Nahi. Types compile time pe remove ho jaate hain. Isliye runtime pe invalid data (jaise API response mein `null`) aaye to TypeScript nahi pakad paayega. Uske liye runtime validation chahiye.

**Q4. Playwright test chalane mein kaun-kaun si layers hoti hain?**
1. Test Code (TypeScript)
2. JavaScript (types hatne ke baad)
3. **Node.js**
4. Playwright Test Runner
5. Playwright API
6. Browser
7. Application

**Q5. Colleague ne `page.gto("...")` likha aur laal line ignore karke test chala diya.**
- **(a) Kya Playwright pehle rokega?** Nahi. Playwright types check nahi karta.
- **(b) Galti kab pakdi jaayegi?** Runtime pe: `TypeError: page.gto is not a function`
- **(c) CI mein kaise rokein?** Tests se pehle `npx tsc --noEmit` step lagao. Type error mila to pipeline fail.
--noEmit = sirf check karo, koi .js file mat banao
