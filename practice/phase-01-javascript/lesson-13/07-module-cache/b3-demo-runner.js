// Order 1: pehle login, phir cart
import "./b1-login-test.js";
import "./b2-cart-test.js";

// >> a1-config.js chali
// login test: retries = 3
// cart test : retries = 3

// Samjho:

// import "./b1-login-test.js"; mein na { } hai na naam. Matlab: "sirf file chala do, kuch uthana nahi", bilkul Step 1 ke require("./b1-login-test.js") jaisa.
// Cart test ne config ko chhua bhi nahi, phir bhi use 3 mila. Kyunki b1 aur b2 dono ke paas same object hai, aur b1 ne use mutate kar diya (1.11 reference trap).