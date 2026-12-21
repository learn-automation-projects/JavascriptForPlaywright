// Same file ko 2 baar import kiya (alag-alag tareeke se)
import { config } from "./a1-config.js";
import * as again from "./a1-config.js";

console.log("config      :", config);
console.log("again.config:", again.config);
console.log("same object?", config === again.config);

// >> a1-config.js chali
// config      : { env: 'staging', retries: 0 }
// again.config: { env: 'staging', retries: 0 }
// same object? true

// Import 2 baar hua, par >> a1-config.js chali sirf 1 baar print hua. File ek hi baar chali.
// same object? true: dono imports ko same object mila (1.11: === on objects tabhi true hota hai jab same reference ho). Step 5 ke c1 demo mein teen alag naam (loginPage, loginPge, xyz) isi wajah se same the.