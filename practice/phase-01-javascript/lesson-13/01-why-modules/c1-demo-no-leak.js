// Kya b1-login-test.js ka `user` yahan dikhta hai?

// Abhi ke liye require("./b1-login-test.js") ka matlab bas itna hai: "us file ko chala do".

const result = require("./b1-login-test.js");

// require ne {} (khaali object) diya. 
// Department ka counter khaali hai, kyunki b1-login-test.js ne kuch export nahi kiya (counter pe kuch nahi rakha).
console.log("require ne kya diya:", result);

// Uska user yahan nahi aaya, isliye ReferenceError: user is not defined aaya.
// 1.9 mein seekha tha ki function ke andar ka variable bahar nahi dikhta. 
// Yahan bhi wahi hai: file ke andar ka variable file ke bahar nahi dikhta.

console.log("user:", user); // trap: last line

/*
🧾 Short summary (Step 1)

| Baat                               | Matlab                                                              |
|------------------------------------|---------------------------------------------------------------------|
| Module                             | Ek file, jiska apna scope hota hai                                  |
| Do files mein same naam (const user) | Koi clash nahi                                                    |
| File ka variable doosri file mein  | ❌ Nahi dikhta (ReferenceError)                                      |
| Bina export ke require             | {}, khaali counter                                                  |
| Playwright mein                    | tests/login.spec.ts, tests/cart.spec.ts dono mein const user ho     |
|                                    | sakta hai, koi problem nahi                                         |
*/
