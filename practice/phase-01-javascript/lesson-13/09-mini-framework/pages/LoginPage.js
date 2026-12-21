// pages/LoginPage.js – Login page ke saare kaam EK jagah (Page Object)
import { config } from "../config.js";

export function createLoginPage(page) {
  return {
    open() {
      page.goto(`${config.baseURL}/login`);
    },
    login(user) {
      page.fill("#email", user.email);
      page.fill("#password", user.password);
      page.click("#login-btn");
    },
  };
}

/*
📖 Samjho (Step 9B – Page Object)

Story: 20 test files mein login hai aur developer ne button id `#login-btn` se `#sign-in` kar diya
→ bina page object 20 files badlo. Page Object = har page ka ek DEPARTMENT: us page ke saare
selectors + actions (open, login) SIRF yahan. Tests bas bolte hain "login karo". Selector badla → sirf YEH file badlo.

- createLoginPage(page) = function jo test ka `page` leta hai aur { open, login } object lautata hai (1.11 method shorthand).
- Methods ke andar `page` aur `config` CLOSURE se yaad rehte hain (1.9).
- Asli Playwright mein yeh CLASS hoti hai (export class LoginPage – 1.19); kaam bilkul yahi.

🎯 Asli Playwright (TypeScript):
  import { Page } from "@playwright/test";
  export class LoginPage {
    constructor(private page: Page) {}
    async open() { await this.page.goto("/login"); }
    async login(user) { ... fill + click ... }
  }
*/
