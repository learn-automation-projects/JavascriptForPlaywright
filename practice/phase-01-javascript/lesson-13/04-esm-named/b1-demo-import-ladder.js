// import hamesha file ke UPAR likhte hain
// V1: sab kuch ek object mein (jaise CJS: const math = require(...))
import * as math from "./a2-math-v2-export-inline.js";
// V2: sirf jo chahiye, naam se
import { add, multiply } from "./a2-math-v2-export-inline.js";
// V3: rename – ESM mein `as` (CJS mein colon tha)
import { PI_ROUNDED as PI } from "./a2-math-v2-export-inline.js";

console.log("V1:", math.add(2, 3));
console.log("V2:", add(2, 3), multiply(2, 3));
console.log("V3:", PI);

// V1: 5
// V2: 5 6
// V3: 3.14

// V1 import * as math ka matlab: "sab (*) lao, aur math naam ke object mein rakho". 
// Phir math.add(...) se use karo. Yeh CJS ke const math = require(...) jaisa hai.

// V2 import { add, multiply } sirf naam wali cheezein laata hai. 
// Yeh destructuring jaisa dikhta hai, par destructuring hai nahi. Yeh import ka apna syntax hai.

// V3 mein rename ke liye ESM as use karta hai: { PI_ROUNDED as PI }. 
// CJS mein colon tha: { PI_ROUNDED: PI }. ⚠️ Dono mix mat karna.

// import lines hamesha file ke upar likhte hain.