// DEMO: khaali array pe every / some — callback chalta bhi hai?
const pagePrices = [];

const allPositive = pagePrices.every((p) => {
  console.log("  every callback chala, p =", p);
  return p > 0;
});
console.log("every on [] =", allPositive);

const anyPositive = pagePrices.some((p) => {
  console.log("  some callback chala, p =", p);
  return p > 0;
});
console.log("some on []  =", anyPositive);

// Safe check: pehle confirm karo ki list khaali nahi hai
const safeCheck = pagePrices.length > 0 && pagePrices.every((p) => p > 0);
console.log("safe check  =", safeCheck);
