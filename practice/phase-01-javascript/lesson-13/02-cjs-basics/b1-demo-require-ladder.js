// Same kaam, LONG → SHORT (4 versions)

// V1: poora object lo, dot se use karo
const math = require("./a2-math-short.js");
console.log("V1:", math.add(2, 3));

// V2: object se ek-ek cheez nikaalo (dot access)
const add = math.add;
const multiply = math.multiply;
console.log("V2:", add(2, 3), multiply(2, 3));

// V3: destructuring (1.12) – require ke saath seedha
const { PI_ROUNDED } = require("./a2-math-short.js");
console.log("V3:", PI_ROUNDED);

// V4: destructuring + rename (colon = rename)
const { add: sum } = require("./a2-math-short.js");
console.log("V4:", sum(2, 3));
