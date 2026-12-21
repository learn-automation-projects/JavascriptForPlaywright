// ============================================================
// Step 9 TASK – mini framework mein CART feature jodo
// Folder: lesson-13\09-mini-framework
// Is file mein sirf sawaal + jawab hain (code nahi chalana). Code naye files mein likhna hai.
//
// Rule: plain Node ESM → apni files ke path mein `.js` ZAROORI. tests\ se `../`, root se `./`.
// ✅ lagane se pehle 2 check: (1) Expected = Actual?  (2) file ka NAAM, function ka NAAM, selector bilkul spec jaisa?
// Fix → save (Ctrl + S) → khud run → Actual copy.
// ============================================================

// ------------------------------------------------------------
// (a) NAYI file banao: test-data\products.js
//     Kaam: ek NAMED export `laptop` (inline form), value: { name: "Laptop", price: 50000 }
//     (Is file ko akela run nahi karna – (d) mein test isko use karega.)
//     Done? (haan / nahi): haan

// ------------------------------------------------------------
// (b) NAYI file banao: pages\CartPage.js   (pages\LoginPage.js ko dekh ke same pattern)
//     - `config` ko ../config.js se import karo
//     - NAMED export function `createCartPage(page)` jo ek object lautaye, jisme 2 methods:
//         open()           → page.goto(`${config.baseURL}/cart`)
//         addItem(product) → page.fill("#search", product.name)  phir  page.click("#add-to-cart")
//     Done? (haan / nahi): haan

// ------------------------------------------------------------
// (c) pages\index.js (barrel) mein CartPage ko jodo.
//     Rule: SHORT form (re-export) – sirf EK nayi line. Purani 2 lines mat chhuo.
//     Aapki nayi line (yahan copy karo): export { createCartPage } from "./CartPage.js";

// ------------------------------------------------------------
// (d) NAYI file banao: tests\c1-cart.spec.js
//     - `test` → ../utils/fake-playwright.js se
//     - `laptop` → ../test-data/products.js se
//     - `createCartPage` → BARREL (../pages/index.js) se   ← dhyaan: CartPage.js se seedha nahi
//     - Ek test: title "user can add laptop to cart"
//         andar: createCartPage(page) → `const cartPage` mein rakho → cartPage.open() → cartPage.addItem(laptop)
//     Run: node tests/c1-cart.spec.js
//     Expected output:
//       ▶ TEST: user can add laptop to cart
//         page.goto  → https://staging.shop.com/cart
//         page.fill  → #search = Laptop
//         page.click → #add-to-cart
//       ✔ done
//     Actual:
// ▶ TEST: user can add laptop to cart
//   page.goto  → https://staging.shop.com/cart
//   page.fill  → #search = Laptop
//   page.click → #add-to-cart
// ✔ done
//     ✅ / ❌: ✅

// ------------------------------------------------------------
// (e) run-all.js mein c1-cart.spec.js ko jodo: a2 wali import line ke THEEK NEECHE (comment block se pehle), ek line, "sirf chalao" wala import.
//     Pehle yeh batao (1): `node run-all.js` mein KITNE "▶ TEST:" print honge? (number): 4
//     Pehle yeh batao (2): signup wale emails ki EXACT values kya hongi? (dono likho): qa1@test.com, qa2@test.com
//     Run: node run-all.js
//     Actual: (sirf saari "▶ TEST:" lines + dono "#email = qa..." lines copy karo): #email = qa1@test.com, #email = qa2@test.com
// ▶ TEST: admin can login
//   page.goto  → https://staging.shop.com/login
//   page.fill  → #email = admin@test.com
//   page.fill  → #password = Admin@123
//   page.click → #login-btn
// ✔ done
// ▶ TEST: new user can sign up
//   page.goto  → https://staging.shop.com/signup
//   page.fill  → #email = qa1@test.com
//   page.click → #signup-btn
// ✔ done
// ▶ TEST: second user can sign up
//   page.goto  → https://staging.shop.com/signup
//   page.fill  → #email = qa2@test.com
//   page.click → #signup-btn
// ✔ done
// ▶ TEST: user can add laptop to cart
//   page.goto  → https://staging.shop.com/cart
//   page.fill  → #search = Laptop
//   page.click → #add-to-cart
// ✔ done
//     ✅ / ❌: ✅ 

// ------------------------------------------------------------
// (f) Sirf socho (code nahi): developer ne "Add to cart" button ka id `#add-to-cart` se `#add-btn` kar diya.
//     Ab KITNI files badalni padengi, aur KAUNSI? (file ka naam likho) + 1 line Why:
//     Jawab: 1 line only and ye wali "page.click("#add-to-cart");" filename CartPage.js
//      kuki locator page wali file me hai
// ------------------------------------------------------------
