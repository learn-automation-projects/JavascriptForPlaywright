// tests/a1-login.spec.js – login test
import { test } from "../utils/fake-playwright.js";
import { config } from "../config.js";
import { adminUser } from "../test-data/users.js";

test("admin can login", ({ page }) => {
  page.goto(`${config.baseURL}/login`);
  page.fill("#email", adminUser.email);
  page.fill("#password", adminUser.password);
  page.click("#login-btn");
});

/*
📖 Samjho (Step 9A – tests/a1-login.spec.js)
- Yeh file tests\ folder mein hai, baaki sab EK FOLDER UPAR → har path `../` se (Step 3). Har path mein `.js` (Step 4).
- ({ page }) = test() ne jo fixtures object bheja, usme se page nikaala (1.12 destructuring).
- Test mein koi URL / password / email HARD-CODED nahi – sab doosre departments (config, test-data) se import.

🎯 Asli Playwright (TypeScript) mein yahi file:
  import { test, expect } from "@playwright/test";   // fake-playwright.js ki jagah asli package
  import { config } from "../config";                 // .ts mein `.js` nahi likhte (Playwright handle karta hai)
  import { adminUser } from "../test-data/users";

  test("admin can login", async ({ page }) => {
    await page.goto(`${config.baseURL}/login`);
    await page.fill("#email", adminUser.email);
    await page.fill("#password", adminUser.password);
    await page.click("#login-btn");
    await expect(page).toHaveURL(/dashboard/);
  });
*/
