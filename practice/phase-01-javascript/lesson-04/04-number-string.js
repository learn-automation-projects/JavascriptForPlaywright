const badgeText = "3";                 // what textContent() gives
const badgeCount = Number(badgeText);
console.log(badgeCount); //3
console.log(typeof badgeCount); // number

const timeout = 5000;
const timeoutText = String(timeout); //string "5000"
console.log(typeof timeoutText); //string

const priceText = "₹1,299";            // price as shown on a product page
const price = Number(priceText); //NaN
console.log(price);
console.log(typeof price);