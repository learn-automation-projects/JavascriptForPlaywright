// Dono files se sab kuch ek object mein lao (import * as)
import * as longMath from "./a1-math-v1-export-list.js";
import * as shortMath from "./a2-math-v2-export-inline.js";

console.log("long :", longMath);
console.log("short:", shortMath);


// long : [Module: null prototype] {
//   PI_ROUNDED: 3.14,
//   add: [Function: add],
//   multiply: [Function: multiply]
// }
// short: [Module: null prototype] {
//   PI_ROUNDED: 3.14,
//   add: [Function: add],
//   multiply: [Function: multiply]
// }

// [Module: null prototype] ka matlab: yeh ek special module object hai, normal {} nahi. 
// Isme keys A→Z order mein dikhti hain (PI_ROUNDED pehle, kyunki capital letters pehle aate hain).