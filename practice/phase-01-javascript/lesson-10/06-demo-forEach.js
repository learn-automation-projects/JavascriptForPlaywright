// DEMO (sirf padho aur dekho): forEach callback ko kaise chalata hai
const tests = ["login", "search", "logout"];

console.log("forEach se pehle");

tests.forEach((item, index) => {
  console.log(`  callback chala → index = ${index}, item = ${item}`);
});

console.log("forEach ke baad");
