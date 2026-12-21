// Q1 helper (CommonJS – .cjs) – is file ko MAT badlo
function slugify(title) {
  return title.toLowerCase().replaceAll(" ", "-");
}

exports.slugify = slugify;
exports = { version: "2.0" }; // exports = ... directly kaam nahi karta, jab tum usse naya object assign karte ho. Lekin exports ko properties add karne ke liye use kar sakte ho.
module.exports.retries = 2;
