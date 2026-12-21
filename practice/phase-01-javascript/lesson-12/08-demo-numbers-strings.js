// Lesson 1.12 - Step 8A DEMO: ES6+ chhote features -> numbers + strings (lamba -> chhota)
// Run: node 08-demo-numbers-strings.js

// ---------- Part A: ** (power / ghaat) ----------
// LONG: Math.pow(base, power)
console.log("A1)", Math.pow(2, 3));
// SHORT: base ** power
console.log("A2)", 2 ** 3);

// A1) 8
// A2) 8

// Playwright jaisa: retry pe wait time double hota jaaye (100, 200, 400 ...)
for (let attempt = 0; attempt < 4; attempt++) {
  console.log(`A3) attempt ${attempt} -> wait ${100 * 2 ** attempt}ms`);
}
// A3) attempt 0 -> wait 100ms     (100 × 2**0 = 100 × 1)
// A3) attempt 1 -> wait 200ms     (100 × 2)
// A3) attempt 2 -> wait 400ms     (100 × 4)
// A3) attempt 3 -> wait 800ms     (100 × 8)

// ---------- Part B: number mein _ (sirf padhne ke liye) ----------
const timeoutOld = 30000;      // kitne zero? gino...
const timeoutNew = 30_000;     // turant dikhta hai: 30 hazaar
console.log("B1)", timeoutOld, "|", timeoutNew, "| same?", timeoutOld === timeoutNew);
console.log("B2)", 1_000_000);   // print mein _ nahi aata

// B1) 30000 | 30000 | same? true
// B2) 1000000

// ⚠️ _ sirf CODE mein likhe number mein chalta hai, string se convert karne pe nahi
console.log("B3)", Number("30_000"));

//B3) NaN

// ---------- Part C: isNaN vs Number.isNaN ----------
// Purana isNaN pehle value ko number banane ki KOSHISH karta hai (coercion, 1.4)
console.log("C1)", isNaN("abc"), "|", isNaN(NaN));
// Number.isNaN sirf tab true jab value SACH MEIN NaN ho
console.log("C2)", Number.isNaN("abc"), "|", Number.isNaN(NaN));

// Playwright jaisa: page se price text aaya, number bana ya nahi?
const priceText = "Rs.N/A";
const price = Number(priceText.replace("Rs.", ""));
console.log("C3)", price, "| galat price?", Number.isNaN(price));

// ---------- Part D: text checks -> includes / startsWith / endsWith ----------
const url = "https://qa.store.com/account/login?next=cart";

// LONG: indexOf (milta nahi toh -1)
console.log("D1)", url.indexOf("/login") !== -1);
// SHORT: includes -> seedha true/false
console.log("D2)", url.includes("/login"));

console.log("D3)", url.startsWith("https://"), "|", url.endsWith("cart"));

// ⚠️ case-sensitive hai (capital/small alag)
console.log("D4)", url.includes("/Login"));
console.log("D5)", url.toLowerCase().includes("/login"));   // fix: pehle sab small karo

// ---------- Part E: padStart / padEnd / repeat ----------
// Test case ID: 7 -> "TC-007"
const num = 7;
// LONG: jab tak 3 digit na ho, aage "0" jodo
let idLong = String(num);
while (idLong.length < 3) {
  idLong = "0" + idLong;
}
console.log("E1)", `TC-${idLong}`);
// SHORT: padStart(kitni lambi, kis se bharo)
console.log("E2)", `TC-${String(num).padStart(3, "0")}`);
console.log("E3)", `TC-${String(123).padStart(3, "0")}`);   // pehle se 3 -> kuch nahi joda

// padEnd + repeat -> report table jaisa
console.log("E4)", "-".repeat(20));
console.log("E5)", "login".padEnd(10, ".") + "PASS");
console.log("E6)", "checkout".padEnd(10, ".") + "FAIL");

// ---------- Part F: data saaf karna -> trim / replaceAll ----------
const rawText = "   Welcome, QA User!   ";
console.log("F1)", `[${rawText}]`);
console.log("F2)", `[${rawText.trim()}]`);        // dono taraf ke spaces gaye
console.log("F3)", `[${rawText.trimStart()}]`);   // sirf aage ke
console.log("F4)", `[${rawText.trimEnd()}]`);     // sirf peeche ke

const rawPrice = " Rs.1,49,999 ";
// replace -> sirf PEHLA match badle | replaceAll -> SAARE
console.log("F5)", rawPrice.trim().replace(",", ""));
console.log("F6)", rawPrice.trim().replaceAll(",", ""));
console.log("F7)", Number(rawPrice.trim().replace("Rs.", "").replaceAll(",", "")));
