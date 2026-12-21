// Lesson 1.10 - Step 12: chaining (filter → map → reduce)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

const products = [
  { name: "Mouse",    price: 500,  inStock: true },
  { name: "Webcam",   price: 2000, inStock: false },
  { name: "Keyboard", price: 1200, inStock: true },
  { name: "Cable",    price: 150,  inStock: true },
];

// ---------- (a) Chain trace karo (har kadam ki VALUE) ----------
const costlyInStock = products
  .filter((p) => p.inStock)
  .filter((p) => p.price > 300)
  .map((p) => p.name.toUpperCase());
console.log(costlyInStock);

// (a) Har kadam ke baad kya bacha? Sirf product ke NAAM likh do (poora object nahi):
// 1st filter (inStock) ke baad:
// Mouse, Keyboard, Cable

// 2nd filter (price > 300) ke baad:
// Mouse, Keyboard

// map ke baad:
// MOUSE, KEYBOARD

// Guess (output line):
// [ 'MOUSE', 'KEYBOARD' ]

// Actual:
// [ 'MOUSE', 'KEYBOARD' ]

// ✅ / ❌ : ✅


// ---------- (b) Kaam: khud likho (page ke row texts → total) ----------
// Socho: page ki table se allTextContents() ne yeh diya (spaces, khaali rows, ₹, comma):
const rowTexts = [" ₹499 ", "", " ₹1,299 ", "  ", "₹150"];

// Kaam 1: const pagePrices = rowTexts ... chain likho, 3 kadam:
//   kadam 1: .map    → har text pe trim()
//   kadam 2: .filter → khaali text ("") hata do
//   kadam 3: .map    → replaceAll("₹", "") + replaceAll(",", "") + Number(...)
//   Expected: pagePrices = [ 499, 1299, 150 ]
// Kaam 2: const pageTotal = pagePrices.reduce(...)  (initial value 0)
// Neeche ki 2 lines mat badlo, apni 2 consts unke UPAR likho.

// YOUR CODE (const pagePrices = ..., const pageTotal = ...):
const pagePrices = rowTexts
.map((price) => price.trim())
.filter((price) => price !== "") 
.map((price) => Number(price.replaceAll("₹", "").replaceAll(",", "")));

const pageTotal = pagePrices.reduce((acc, price) => acc + price, 0);

console.log("Prices:", pagePrices);
console.log("Total:", pageTotal);

//   Trace (har kadam ke baad array):
//     kadam 1 (trim) ke baad   → ["₹499", "", "₹1,299", "", "₹150"]
//     kadam 2 (filter) ke baad → ["₹499", "₹1,299", "₹150"]
//     kadam 3 (Number) ke baad → [499, 1299, 150]

//   Guess (2 lines):
// Prices: [ 499, 1299, 150 ]
// Total: 1948
//   Actual:
// Prices: [ 499, 1299, 150 ]
// Total: 1948
//   ✅ / ❌ :  ✅


// ===================== ⚠️ TRAP: neeche hi rehne do (crash hoga) =====================
// (c) Kisi ne map ki jagah forEach laga diya, aur uske baad chain mein .filter lagaya.
const shopriceNames = products
  .map((p) => p.name)
  .filter((name) => name.length <= 5);
console.log(shopriceNames);
//   Guess (error naam + message): TyoeError: Cannot read propepriceies of undefined (reading 'filter')
//   Actual (exact copy): TypeError: Cannot read propepriceies of undefined (reading 'filter')
//   ✅ / ❌ : ✅
//   Why (1 line, apne shabdon mein): forEach ne .filter ko kya diya?
//   Answer: undefined dia kuki foreach undefined return kapricea hai 
//
//   Fix: upar wale code mein sirf forEach shabd ko sahi method se badlo (baaki sab same).
//   Fix ke baad Actual (output line copy karo): [ 'Mouse', 'Cable' ]
