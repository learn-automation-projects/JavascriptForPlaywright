// DEMO: same total, 2 tareeke — loop vs reduce
const prices = [100, 250, 50];

// Tareeka 1: for..of loop (1.7)
let loopTotal = 0;                 // let: baar-baar badlega
for (const price of prices) {
  loopTotal = loopTotal + price;
}
console.log("loop total   =", loopTotal);

// Tareeka 2: reduce
const reduceTotal = prices.reduce((acc, price) => acc + price, 0);   // const: ek baar bana, bas
console.log("reduce total =", reduceTotal);

// Asli fayda: doosre methods ke saath ek line mein jud jaata hai (chaining, agla step)
const cart = [
  { name: "Mouse",  price: 500,  inStock: true },
  { name: "Webcam", price: 2000, inStock: false },
  { name: "Cable",  price: 150,  inStock: true },
];
const inStockTotal = cart
  .filter((item) => item.inStock)
  .reduce((acc, item) => acc + item.price, 0);
console.log("in-stock total =", inStockTotal);
