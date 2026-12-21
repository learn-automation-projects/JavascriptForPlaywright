// b1 jaisa, bas har kadam pe print
import { config } from "./a1-config.js";

console.log("[login] config milte hi :", config);
config.retries = 3; // ✏️ yahan likha (badla)
console.log("[login] badalne ke baad:", config);
