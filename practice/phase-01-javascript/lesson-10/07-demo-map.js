// DEMO (sirf padho aur dekho): map har round ka RETURN jama karta hai
const tests = ["login", "search", "logout"];

const upper = tests.map((item, index) => {
  const newValue = item.toUpperCase();
  console.log(`  round ${index}: item = ${item} → return ${newValue}`);
  return newValue;
});

console.log("upper =", upper);
console.log("tests =", tests);
