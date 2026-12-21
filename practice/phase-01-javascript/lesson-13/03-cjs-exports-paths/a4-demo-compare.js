// Teeno tareeke ka result compare karo
const v1 = require("./a1-export-v1-object.js");
const v2 = require("./a2-export-v2-module-dot.js");
const v3 = require("./a3-export-v3-exports-dot.js");

console.log("V1:", v1);
console.log("V2:", v2);
console.log("V3:", v3);

// V1: { add: [Function: add], appName: 'ShopApp' }
// V2: { add: [Function: add], appName: 'ShopApp' }
// V3: { add: [Function: add], appName: 'ShopApp' }

// Samjho:
// Node har file shuru hone se pehle chupke se 2 cheezein bana deta hai: 
// ek khaali box module.exports = {}, aur us box pe ek doosra label exports. 
// Dono same box hain (1.11 wala reference).

// V2 mein module.exports.add = add likha, yaani box mein ek key daali 
// (1.11: object mein key add karna).

// V3 mein exports.add = add likha. Yeh same box hai, bas chhota naam use kiya. 
// Isliye teeno ka result same hai.