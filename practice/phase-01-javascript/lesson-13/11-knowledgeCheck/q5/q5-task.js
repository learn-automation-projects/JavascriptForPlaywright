// ============================================================
// Q5 – mini framework: barrel + import.meta.dirname + fixtures
// File ki jagah: 11-knowledgeCheck\q5\q5-task.js
//   q5\pages\CheckoutPage.js  (createCheckoutPage – MAT badlo)
//   q5\pages\index.js         (barrel – (a) yahan likhna hai)
//   q5\test-data\order.json   ({ address, total })
//   q5\utils\fake-playwright.js (test – MAT badlo)
// Run (11-knowledgeCheck folder se – q5 ke ANDAR nahi):   node q5/q5-task.js
// ✅ se pehle 2 check: (1) Expected = Actual?  (2) har cheez spec wali jagah se import hui?
// ============================================================

// ------------------------------------------------------------
// (a) q5\pages\index.js mein barrel line likho (wahan instruction hai).
//
// (b) Neeche IMPORTS mein 4 cheezein lao:
//       - `test`               → ./utils/fake-playwright.js se
//       - `createCheckoutPage` → BARREL (./pages/index.js) se – CheckoutPage.js se seedha NAHI
//       - `readFileSync`       → "node:fs" se (named)
//       - `path`               → "node:path" se (default)

// ----------------- IMPORTS (b) -----------------
import { test } from './utils/fake-playwright.js';
import { createCheckoutPage } from './pages/index.js';
import { readFileSync } from "node:fs";
import path from "node:path";

// ------------------------------------------------------------
// (c) order.json padho → `const order` mein rakho.
//     Rule: path `path.join(import.meta.dirname, ...)` se banao – kyunki file q5 ke BAHAR se chalegi.

// YOUR CODE (c):
const order = JSON.parse(readFileSync(path.join(import.meta.dirname, "test-data", "order.json"), "utf8"));

// ------------------------------------------------------------
// (d) Ek test likho: title "user can place order"
//     andar: createCheckoutPage(page) → `const checkoutPage` → checkoutPage.open() → checkoutPage.placeOrder(order)
//     Expected (node q5/q5-task.js):
//       ▶ TEST: user can place order
//         page.goto  → https://staging.shop.com/checkout
//         page.fill  → #address = MG Road, Pune
//         page.click → #place-order
//       ✔ done

// YOUR CODE (d):
test("user can place order", ({page}) => {
    const checkoutPage = createCheckoutPage(page);
    checkoutPage.open();
    checkoutPage.placeOrder(order);
});

//     Actual:
// ▶ TEST: user can place order
//   page.goto  → https://staging.shop.com/checkout
//   page.fill  → #address = MG Road, Pune
//   page.click → #place-order
// ✔ done
//     ✅ / ❌:
//
// ------------------------------------------------------------
// (e) Sirf likho (code nahi chalega): agar yeh ASLI Playwright TypeScript project hota
//     (q5\tests\checkout.spec.ts, pages barrel = q5\pages\index.ts),
//     to file ki pehli 2 import lines kya hoti? (test + expect, aur CheckoutPage barrel se)
//     Jawab:
// import { test, expect } from "@playwright/test";
// import { CheckoutPage } from "../pages/index.ts";
//
// ------------------------------------------------------------
