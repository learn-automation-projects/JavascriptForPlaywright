// Lesson 1.8 - Step 3: return (hand the value back) vs console.log (just show it)

function addPrint(a, b) {
  console.log(a + b);      // only SHOWS the value on screen
}

function addReturn(a, b) {
  return a + b;            // HANDS the value back to the caller
}

const x = addPrint(2, 3); // 5 print karega
const y = addReturn(2, 3); //5 return karega, lekin print nahi karta.

console.log(`x = ${x}`); //x = undefined
console.log(`y = ${y}`); //y = 5

// (a) Full output guess, line by line (hint: 3 lines):
// 5
// x = undefined
// y = 5

// (b) What is stored in x? Why?
// undefined. function mein return statement nahi hai. and JS defaultundefined return karta hai

// (c) ⚠️ Add at the bottom:  const z = addReturn(10, 20);
//     (no console.log after it). What extra gets printed? Why?
const z = addReturn(10, 20);
// Answer: Nothing! kuki console.log() nahi hai, isliye screen par kuch print nahi hoga.