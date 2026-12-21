// tests/b2-pom-v2.spec.js – same test, par pages BARREL (index.js) se – ek hi line
import { test } from "../utils/fake-playwright.js";
import { adminUser } from "../test-data/users.js";
import { nextEmail } from "../utils/email.js";
import { createLoginPage, createSignupPage } from "../pages/index.js";

test("admin can login (POM)", ({ page }) => {
  const loginPage = createLoginPage(page);
  loginPage.open();
  loginPage.login(adminUser);
});

test("user can sign up (POM)", ({ page }) => {
  const signupPage = createSignupPage(page);
  signupPage.open();
  signupPage.signup(nextEmail());
});

/*
📖 Samjho (Step 9B – V2: barrel se import)
- b1 mein pages ke liye 2 import lines thi, yahan 1 (`from "../pages/index.js"`). 30 pages ho to bahut farak.
- Output b1 jaisa hi – sirf import ka RAASTA badla, kaam nahi.
*/
