// Step 1B – asli crash report padhna (RangeError)
// Run: node b2-demo-range-crash.js

function makeLine(count) {
  return "=".repeat(count);
}

function printReportHeader(title, width) {
  console.log(makeLine(width));
  console.log(title);
}

console.log("A) start");
printReportHeader("Smoke Report", 12);
printReportHeader("Broken Report", -1); // width = -1 → repeat(-1)
console.log("B) end");

/*
📖 Samjho (Step 1B – b2-demo-range-crash.js)

Yahan humne error khud nahi banaya. JS ne khud RangeError banaya aur THROW kar diya,
kyunki "=".repeat(-1) ho hi nahi sakta (minus baar repeat?).
Thrown error ko kisi ne pakda nahi (try/catch Step 3 mein) → program CRASH → "B) end" nahi chala.

Crash report UPAR se NEECHE:
1) Pehli line: file ka path + line number (:5) → jahan error aaya
2) Wo code line + neeche ^ (caret) → line mein kis jagah
3) "RangeError: Invalid count value: -1" → name + ": " + message
4) "at String.repeat (<anonymous>)" → JS ka apna built-in function, hamari file nahi → SKIP
5) "at makeLine (...b2-demo-range-crash.js:5:14)" → APNI file ki pehli line = yahan toota
6) "at printReportHeader (...:9:15)" → kisne bulaya
7) "at Object.<anonymous> (...:15:1)" → main line 15 = galat data (-1) yahan se aaya
8) node:internal lines → SKIP
9) "Node.js v26.13.1" → version

Seekh: error makeLine (line 5) mein dikha, par asli galti line 15 ka -1 tha.
Stack neeche tak padho → "kisne galat data bheja" bhi milta hai.
*/

/*
🧾 Short summary (Step 1) – Error object

| Cheez                | Kya hai                                     | Example / note                             |
|----------------------|---------------------------------------------|--------------------------------------------|
| new Error("msg")     | Complaint slip LIKHNA (object banana)       | Program NAHI rukta (throw = Step 2)        |
| error.name           | Error ka type                               | "Error", "TypeError", "RangeError" ...     |
| error.message        | Kya hua (text)                              | "Login button not found"                   |
| error.stack          | Kahan bana + kisne bulaya (file:line:col)   | Upar se neeche padho, node:internal skip   |
| typeof error         | "object"                                    | Dot se padho (1.11)                        |
| Built-in types       | JS khud banata + throw karta hai            | ReferenceError, TypeError, SyntaxError, RangeError |
| Crash report         | Thrown error jise kisi ne pakda nahi        | Pehli APNI file:line = kahan toota          |

📌 Slip likhna (new Error) ≠ chain kheenchna (throw).
📌 Stack mein apni file ki line dhoondho; neeche wali lines batati hain galat data kahan se aaya.
*/
