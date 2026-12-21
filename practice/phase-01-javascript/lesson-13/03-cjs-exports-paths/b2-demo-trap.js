// b1 ne kya bheja?
const result = require("./b1-export-trap.js");
console.log("require ne diya:", result);


// start: same box? true
// after: same box? false
// require ne diya: {}

// Samjho:

// start: true: shuru mein exports aur module.exports same box hain.
// exports = { ... } reassignment hai (1.3 + 1.11). Isne exports label ko naye box pe chipka diya. Purane box mein kuch nahi daala.
// after: false: ab dono alag box hain.


// Node hamesha module.exports wala box bhejta hai, jo khaali reh gaya. Isliye require ne {} diya. Koi error nahi aata, bas chupchaap khaali object milta hai, isliye yeh khatarnak hai.
// 📌 Rule: ya to module.exports = { ... } likho, ya exports.x = .... exports = ... kabhi nahi.