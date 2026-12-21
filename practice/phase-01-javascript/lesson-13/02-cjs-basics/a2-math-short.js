// Department: math (SHORT export – same cheez)
function add(a, b) {
  return a + b;
}
function multiply(a, b) {
  return a * b;
}
const PI_ROUNDED = 3.14;

// Shorthand (1.11): { add: add } → { add }
module.exports = { add, multiply, PI_ROUNDED };
