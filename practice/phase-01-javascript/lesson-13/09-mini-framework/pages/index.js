// pages/index.js – barrel (SHORT): ek line mein "le aao aur aage bhej do" (re-export)
export { createLoginPage } from "./LoginPage.js";
export { createSignupPage } from "./SignupPage.js";
export { createCartPage } from "./CartPage.js";
/*
📖 Samjho (Step 9B – barrel SHORT = re-export)
- `export { createLoginPage } from "./LoginPage.js"` = "is file se lo aur SEEDHA aage bhej do" → RE-EXPORT.
- Barrel khud is naam ko use nahi karta, bas counter pe rakh deta hai.
- Tests: import { createLoginPage, createSignupPage } from "../pages/index.js";  → N lines ki jagah 1 line.

🎯 Asli Playwright (TypeScript):
  // pages/index.ts
  export { LoginPage } from "./LoginPage";
  export { SignupPage } from "./SignupPage";
  // tests/login.spec.ts
  import { LoginPage } from "../pages";   // folder ka naam = index file (TS handle karta hai)
*/
