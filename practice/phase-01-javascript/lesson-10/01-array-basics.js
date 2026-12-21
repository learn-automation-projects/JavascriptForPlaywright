// Lesson 1.10 - Step 1: array basics (index, length, last item)
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

const browsers = ["chromium", "firefox", "webkit"];

console.log(browsers);
console.log(browsers.length);
console.log(browsers[0]);
console.log(browsers[2]);

// (a) Upar ki 4 lines ka output kya aayega?
//     Hint: pehli line poora array print karti hai. Node array ko kaise dikhata hai
//     (brackets, quotes, spaces) — Actual dhyan se, exact copy karna.
//   Guess: [ 'chromium', 'firefox', 'webkit' ] -> 3 -> "chromium" -> "webkit"
//   Actual: 
// [ 'chromium', 'firefox', 'webkit' ]
// 3
// chromium
// webkit
//   ✅ / ❌ : ✅ 


// (b) Kaam: "webkit" (last item) ko 2 tareeke se print karo. Neeche 2 lines likho:
//     1st line: length wala tareeka  → browsers[browsers.length - 1]
//     2nd line: at wala tareeka      → browsers.at(-1)
//     Phir guess likho aur run karo.

// YOUR CODE (2 lines):
    console.log(browsers[browsers.length - 1]);
    console.log(browsers.at(-1));    

//   Guess:
// webkit
// webkit
//   Actual:
// webkit
// webkit
//   ✅ / ❌ : ✅
//   Sawaal: agar kal array mein 4th browser "msedge" add ho jaye, toh kya
//   browsers[2] abhi bhi last item dega? Aur browsers.at(-1)? (1 line)
//   Answer: browsers[2] last item nhi dega but browsers.at(-1) ye last item dega kuki  browsers[2] 
// isme index fix kar dia hai but browsers.at(-1) isme last se start karega


// ===================== ⚠️ TRAP: neeche hi rehne do =====================
// (c) Yeh 2 lines kya print karengi? Error aayega ya kuch aur?
console.log(browsers[browsers.length]);
console.log(browsers[10]);
//   Guess:
//  undefined -> undefined
//   Actual:
// undefined
// undefined
//   ✅ / ❌ : ✅ 
//   Why (1 line, apne shabdon mein): browsers[browsers.length] kyun nahi chala?
//   Answer: kuki browsers[3] and browsers[10] hai hi nhi iss liye undefined aayega
// Java me outof bound exception aati
