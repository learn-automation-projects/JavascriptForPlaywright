// Har test apni copy banata hai
import { createConfig } from "./c1-config-factory.js";

const loginConfig = createConfig({ retries: 3 }); // login ko 3 chahiye
const cartConfig = createConfig();                // cart ko default

console.log("login test: retries =", loginConfig.retries);
console.log("cart test : retries =", cartConfig.retries);
console.log("same object?", loginConfig === cartConfig);

// >> c1-config-factory.js chali
// login test: retries = 3
// cart test : retries = 0
// same object? false

// Samjho:

// File abhi bhi ek baar chali, aur function cache hua. Par function ko har baar call karne pe { ...defaultConfig, ...overrides } se naya object banta hai (1.12 spread).
// Login ko apna 3 mila, cart ko apna 0. same object? false ka matlab hai ki ab koi kisi ko chhu nahi sakta.
// defaultConfig export hi nahi kiya, to bahar se koi use badal bhi nahi sakta (1.9 ka private data jaisa).

/*
🧾 Short summary (Step 7) – module ek hi baar chalta hai (cache)

| Baat                                | Code / Output                                  | Matlab                                          |
|-------------------------------------|------------------------------------------------|-------------------------------------------------|
| Same file 2 baar import             | ">> a1-config.js chali" sirf 1 baar            | Node pehli baar chalata hai, phir CACHE se deta hai |
| Dono imports                        | config === again.config → true                 | SAME object (1.11 reference)                    |
| Sirf chalao, kuch mat uthao         | import "./b1-login-test.js";                   | Step 1 ke require("./x.js") jaisa               |
| ⚠️ Ek file ne shared object badla     | config.retries = 3 (b1)                        | doosri file (b2) ko bhi 3 dikha                 |
| ⚠️ Order badla → result badla         | b3: cart 3  /  b4: cart 0                      | order pe depend = FLAKY test (1.9)              |
| ✅ Fix: factory function             | export function createConfig(o = {}) { return { ...defaultConfig, ...o }; } | har call pe NAYA object |
| Fix ka result                       | login 3, cart 0, same object? false            | ek test doosre ko nahi chhuta                    |

📌 Cache ka FAYDA: config/file ek hi baar padhi jaati hai, sab files ko same milti hai (fast, ek hi "source of truth").
📌 Cache ka KHATRA: shared object ko mutate kiya to sab files mein badal jaata hai.
📌 Rule: module se jo object export ho, use READ karo, badlo mat. Badalna ho to apni copy banao (spread / factory).
📌 Playwright mein: har test ko FRESH page/context milta hai (test isolation) – isi khatre se bachne ke liye.
   Test data ke liye factory: createUser({ role: "admin" }) – shared `export const user` ko mutate mat karo.
   CommonJS (require) mein bhi same cache hota hai.
*/
