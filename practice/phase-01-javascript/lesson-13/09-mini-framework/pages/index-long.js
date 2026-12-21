// pages/index-long.js – barrel (LONG): pehle import, phir export
import { createLoginPage } from "./LoginPage.js";
import { createSignupPage } from "./SignupPage.js";
import { createCartPage } from "./CartPage.js";
export { createLoginPage, createSignupPage, createCartPage };

/*
📖 Samjho (Step 9B – barrel LONG)
- Barrel = pages department ka RECEPTION counter: har page ki file pe alag jaane ki jagah ek hi jagah se sab lo.
- LONG: pehle `import`, phir neeche `export { }` (Step 4 ki "export list" jaisa).
*/
