// Step 1A – Error object: new Error("message")
// Run: node a1-demo-new-error.js

console.log("A) Program start");

// LONG: message pehle variable mein, phir error banao
const text = "Login button not found";
const error1 = new Error(text);

// SHORT: message seedha bracket mein
const error2 = new Error("Cart is empty");

console.log("B) name    =", error1.name);
console.log("C) message =", error1.message);
console.log("D) typeof  =", typeof error1);
console.log("E) error2  =", error2.name, "|", error2.message);

console.log("F) Error bana, phir bhi program chal raha hai");

/*
📖 Samjho (Step 1A – a1-demo-new-error.js)

Story: Error = ek "complaint slip".
- new Error("...") = slip LIKHNA. Slip likhne se train nahi rukti.
- Train tab rukti hai jab slip ko "throw" karte ho (emergency chain) → Step 2.
  Isliye line F chal gayi.

Error ek OBJECT hai (typeof = "object"), isliye dot se padhte hain (1.11 jaisa):
- error.name    → error ka TYPE   ("Error")
- error.message → jo text humne diya ("Login button not found")
- error.stack   → error KAHAN bana (file:line) → a2 file mein

LONG vs SHORT: dono same hain. Message variable mein rakho ya seedha bracket mein do.
*/
