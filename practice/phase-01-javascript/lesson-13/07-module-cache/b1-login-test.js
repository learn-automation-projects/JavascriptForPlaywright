// "Login test" – isko 3 retries chahiye the, to config hi badal diya ❌
import { config } from "./a1-config.js";

config.retries = 3;
console.log("login test: retries =", config.retries);
