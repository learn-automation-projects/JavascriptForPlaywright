// pages/SignupPage.js – Signup page ke saare kaam EK jagah (Page Object)
import { config } from "../config.js";

export function createSignupPage(page) {
  return {
    open() {
      page.goto(`${config.baseURL}/signup`);
    },
    signup(email) {
      page.fill("#email", email);
      page.click("#signup-btn");
    },
  };
}

/*
📖 Samjho (Step 9B – SignupPage.js)
- LoginPage jaisa hi: signup page ke selectors (#email, #signup-btn) + actions (open, signup) EK jagah.
- Har page ki apni file → ek page badla to sirf uski file badlo.
*/
