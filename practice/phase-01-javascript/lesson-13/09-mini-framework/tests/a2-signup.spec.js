// tests/a2-signup.spec.js – signup tests (har baar naya email chahiye)
import { test } from "../utils/fake-playwright.js";
import { config } from "../config.js";
import { nextEmail } from "../utils/email.js";

test("new user can sign up", ({ page }) => {
  page.goto(`${config.baseURL}/signup`);
  page.fill("#email", nextEmail());
  page.click("#signup-btn");
});

test("second user can sign up", ({ page }) => {
  page.goto(`${config.baseURL}/signup`);
  page.fill("#email", nextEmail());
  page.click("#signup-btn");
});

/*
📖 Samjho (Step 9A – tests/a2-signup.spec.js)
- Dono tests nextEmail() call karte hain → qa1@test.com, qa2@test.com (unique).
- nextEmail ka closure shared hai (cache) – isliye count aage badhta hai, reset nahi hota.
- config.js ko a1 aur a2 dono import karte hain, par file EK hi baar chalti hai.
*/
