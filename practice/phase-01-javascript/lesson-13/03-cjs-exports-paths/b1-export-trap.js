// ⚠️ TRAP: `exports` ko naya object de diya
function add(a, b) {
  return a + b;
}
const appName = "ShopApp";

console.log("start: same box?", exports === module.exports);

exports = { add, appName }; // ❌ label hat gaya, counter pe kuch nahi gaya

console.log("after: same box?", exports === module.exports);
