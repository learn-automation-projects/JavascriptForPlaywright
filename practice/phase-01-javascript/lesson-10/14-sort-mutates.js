// Lesson 1.10 - Step 14: sort original badalta hai, toSorted, "column sorted hai?" test
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se EXACT copy) → ✅ ya ❌ → Why

// ---------- (a) sort ke baad original ka kya hua? ----------
const scores = [40, 10, 30];
const sortedScores = scores.sort((a, b) => a - b);
console.log("sortedScores:", sortedScores); // [ 10, 30, 40 ]
console.log("scores:", scores); // [ 10, 30, 40 ]

// (a) Dono lines ka output kya aayega? scores (original) badla ya nahi?
//   Guess:
// sortedScores: [ 10, 30, 40 ]
// scores: [ 10, 30, 40 ]
//   Actual:
// sortedScores: [ 10, 30, 40 ]
// scores: [ 10, 30, 40 ]
//   ✅ / ❌ :  ✅ 


// ---------- (b) Kaam: khud likho (toSorted) ----------
const names = ["webkit", "chromium", "firefox"];

// Kaam: names.toSorted() se A-Z sorted copy banao, result const sortedNames mein rakho.
//   (naam hain, numbers nahi, toh compare function ki zaroorat nahi)
// Neeche ki 2 lines mat badlo, apni const sortedNames wali line unke UPAR likho.

// YOUR CODE (const sortedNames = ...):
 const sortedNames = names.toSorted();

console.log("sortedNames:", sortedNames); // [ 'chromium', 'firefox', 'webkit' ]
console.log("names:", names); // [ 'webkit', 'chromium', 'firefox' ]

//   Guess:
// sortedNames: [ 'chromium', 'firefox', 'webkit' ]
// names: [ 'webkit', 'chromium', 'firefox' ]
//   Actual:
// sortedNames: [ 'chromium', 'firefox', 'webkit' ]
// names: [ 'webkit', 'chromium', 'firefox' ]
//   ✅ / ❌ : ✅


// ---------- (c) Kaam: "Price: Low to High" column sahi sorted hai? ----------
// Do pages ka data hai:
const pageA = [150, 1299, 499];   // page A
const pageB = [150, 499, 1299];   // page B

    // Kaam: dono ke liye expected banao, toSorted + compare function (chhote se bada) se:
    //   const expectedA = pageA.toSorted(...)
//   const expectedB = pageB.toSorted(...)
// Neeche ki 2 compare lines mat badlo (yeh join wala compare maine likh diya hai),
// apni 2 const lines unke UPAR likho.

// YOUR CODE (2 lines):
const expectedA = pageA.toSorted((a, b) => a - b);
const expectedB = pageB.toSorted((a, b) => a - b);

console.log("Page A sorted?", pageA.join() === expectedA.join());
console.log("Page B sorted?", pageB.join() === expectedB.join());

console.log(`Page A sorted? ${pageA.join()} is not equals to ${expectedA.join()}`);
//           Page A sorted? 150,1299,499 is not equals to 150,499,1299
// join() kyun? Do arrays ko seedha === se compare karo toh hamesha false aata hai
// (jab tak dono same array na hon), chahe values same hon. === dekhta hai ki 
// “kya yeh wahi array hai?”, values nahi dekhta 
// (iska poora “kyun” 1.11 mein, reference wala concept). Isliye dono ko join() 
// se text banake compare kiya. Playwright mein iske liye expect(actual).toEqual(expected) hota hai,
//  jo values compare karta hai (Phase 2).

//   Guess (2 lines):
// Page A sorted? false
// Page B sorted? true
//   Actual:
// Page A sorted? false
// Page B sorted? true
//   ✅ / ❌ :✅ 
//   Sawaal (1 line): kis page pe BUG hai, aur kaise pata chala?
//   Answer:page A pe Bug hai kuki original array and copied array me values same order me nhi hai 


// ---------- (d) Bina chalaye batao: original BADALTA hai ya NAHI? ----------
// Har method ke aage likho: "badalta" ya "nahi badalta"
//   sort      → badalta
//   toSorted  → nahi badalta
//   map       → nahi badalta
//   filter    → nahi badalta
//   push      → badalta
//   splice    → badalta
//   slice     → nahi badalta
