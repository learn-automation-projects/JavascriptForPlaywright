console.log(Number("5 items"));
console.log(parseInt("5 items"));

console.log(parseFloat("499.99 USD"));
console.log(parseInt("499.99 USD"));

console.log(parseInt("₹1,299"));

// Clean the text first, then convert
const priceText = "₹1,299";
const cleanText = priceText.replaceAll("₹", "").replaceAll(",", "");
console.log(cleanText);
console.log(Number(cleanText));