// r3-legacy-helpers.cjs – PURANA CommonJS helper (.cjs = hamesha CommonJS)
function formatPrice(amount) {
  return `Rs. ${amount.toFixed(2)}`;
}

module.exports = { formatPrice };
