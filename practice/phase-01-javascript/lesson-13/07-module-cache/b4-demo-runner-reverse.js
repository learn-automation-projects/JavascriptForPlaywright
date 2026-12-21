// Order 2: pehle cart, phir login (sirf order badla)
import "./b2-cart-test.js";
import "./b1-login-test.js";

// >> a1-config.js chali
// cart test : retries = 0
// login test: retries = 3

// Samjho:

// Code wahi hai, sirf order badla, aur cart ka result 3 se 0 ho gaya.
// Test ka result order pe depend kare, to woh flaky test hai (1.9 ka global state wala khatra). CI mein kabhi pass, kabhi fail, aur local pe reproduce nahi hota.