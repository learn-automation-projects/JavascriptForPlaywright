// tests/b1-pom-v1.spec.js – Page Object ke saath (har page ALAG file se import)
import { test } from "../utils/fake-playwright.js";
import { adminUser } from "../test-data/users.js";
import { nextEmail } from "../utils/email.js";
import { createLoginPage } from "../pages/LoginPage.js";
import { createSignupPage } from "../pages/SignupPage.js";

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
📖 Samjho (Step 9B – V1: har page ALAG file se import)
- Output 9A ke a1 jaisa hi – par test ab English jaisa padhta hai: open() → login(adminUser).
- Test mein ab EK BHI selector nahi. `#login-btn` badle → sirf pages/LoginPage.js badlegi.
- Pages ke liye 2 import lines (LoginPage.js, SignupPage.js) – V2 (b2) mein barrel se 1 line.
- `qa1` dobara aaya kyunki yeh NAYA `node` run hai → naya cache → count phir 1 (Step 7).
*/
