// r4-LoginPage.js – Page Object (selectors + actions EK jagah)
import config from "./r1-config.js";

export function createLoginPage(page) {
  return {
    open() {
      page.goto(`${config.baseURL}/login`);
    },
    login(user) {
      page.fill("#email", user.email);
      page.click("#login-btn");
    },
  };
}
