// V3: SHORTCUT – `exports` = `module.exports` ka chhota naam
function add(a, b) {
  return a + b;
}
const appName = "ShopApp";

exports.add = add;
exports.appName = appName;
