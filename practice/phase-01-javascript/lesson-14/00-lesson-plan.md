# Lesson 1.14 – Lesson Plan (kya seekhenge)

> **Topic:** Error handling – `Error` object, `throw`, `try/catch/finally`, rethrow, custom errors
> **Folder:** `practice/phase-01-javascript/lesson-14/` · har step ka apna **sub-folder** (jaise `02-throw\`)
> **Run:** pehle us sub-folder mein `cd` karo, phir `node <file>` (files reading order mein: `a1-`, `b1-`, `b2-` …)
> **Flow har step mein:** demo → doubts → task (Guess / Actual / ✅ / Why) → review → doubts

🚆 **Ek line mein poora lesson:** program ek **train** hai jo line-by-line chalti hai.
- **Error** = ek **complaint slip**: kya hua (`message`), kis type ka (`name`), aur kahan hua (`stack` → file:line).
- **`throw`** = **emergency chain** kheenchna: train wahin rukti hai, aage ki lines nahi chalti.
- **`try/catch`** = rassi pe chalne wale ke neeche **safety net**: girega to net pakad lega, show (program) chalta rahega.
- **`finally`** = **ghar se nikalte waqt light band karna**, chahe kuch bhi ho (pass, fail, ya `return`).

---

| Step | Topic | Kya seekhenge (1 line) | Playwright mein kahan dikhega | Practice folder |
|---|---|---|---|---|
| 1 | `Error` object | `new Error("msg")` → `name`, `message`, `stack`; built-in types `TypeError`, `ReferenceError`, `SyntaxError`, `RangeError` | Har fail test ki report: `Error: ...` + file:line | `01-error-object\` |
| 2 | `throw` | Apna error phenkna; `throw` function rokta hai (jaise `return`) par seedha `catch` pe jaata hai; string nahi, `Error` phenko; guard + `throw` | Helper mein galat input pe zor se fail karna (`"email missing"`) | `02-throw\` |
| 3 | `try/catch` | Error pakadne ke baad program **chalta rehta hai**; `catch (error)` → `error.name`/`error.message`; `catch {}`; sirf `try` ke andar wala code protected; `JSON.parse` SyntaxError vs file-level SyntaxError | Optional cheez (cookie banner) na mile to bhi test aage chale | `03-try-catch\` |
| 4 | `finally` | Hamesha chalta hai (pass, error, `return` ke baad bhi); cleanup ke liye | Logout, test data delete, browser/page close | `04-finally\` |
| 5 | Rethrow + error mat chhupao | catch → context jodo → dobara `throw`; `{ cause: error }`; khaali `catch {}` = **false PASS** | `try { expect(...) } catch {}` = test jhooth-mooth pass | `05-rethrow-dont-swallow\` |
| 6 | Custom errors | `class ValidationError extends Error` (preview), `instanceof` / `error.name` se type pehchaanna | Report mein failure ki category (data / network / assertion) | `06-custom-errors\` |
| 7 | Loops mein errors / retry | `try/catch` retry loop ke andar (max attempts), saare errors array mein jama karke end mein report | Flaky step ka retry, soft-assertion style report | `07-loops-retry\` |
| 8 | Playwright connection | `expect` fail = thrown `Error`, `TimeoutError`, cleanup `finally`/`afterEach`, `expect.soft` preview, helper error mein context | Asli test fail hone ka poora flow (fake `page`/`expect`) | `08-playwright-connection\` |
| – | Revision (Playwright examples) | Har concept ek framework scenario mein | Poora framework feel | `09-revision\` |
| – | Knowledge check | 5 sawaal + optional bonus | – | `10-knowledgeCheck\` |

> Demo files ke naam `a1-demo-*.js` jaise honge (main chalaunga, aap dekhoge). Task files step ke folder mein.

**Coming later (abhi nahi):** `await` ke saath `try/catch` + Promise rejection (1.15) · event loop (1.16) · `fs`/JSON file errors detail mein (1.18) · classes + `extends`/`super` poori tarah (1.19) · TypeScript mein `catch (error: unknown)` (Phase 1B) · asli `expect.soft`, `test.step`, `afterEach`, fixtures (Phase 2–3)

---

## ✅ Checklist (step complete hone par tick karo)
- [ ] Step 1 – `Error` object (`name`, `message`, `stack`, built-in types)
- [ ] Step 2 – `throw` (emergency chain, guard + `throw`)
- [ ] Step 3 – `try/catch` (safety net, program chalta rehta hai)
- [ ] Step 4 – `finally` (cleanup, hamesha chalta hai)
- [ ] Step 5 – Rethrow + error mat chhupao (`cause`, false PASS)
- [ ] Step 6 – Custom errors (`ValidationError`, `instanceof`)
- [ ] Step 7 – Loops mein errors / retry (errors jama karna)
- [ ] Step 8 – Playwright connection (fake `page`/`expect`)
- [ ] Revision file
- [ ] Knowledge check + review
- [ ] Notes file `lessons/lesson-1.14-error-handling.md`
