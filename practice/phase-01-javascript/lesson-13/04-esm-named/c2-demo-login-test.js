// Department: login test
import { config } from "./c1-config.js";

const { baseURL, timeout } = config; // 1.12 destructuring (yeh import nahi hai)

console.log("Open:", `${baseURL}/login`);
console.log("Timeout:", timeout);
