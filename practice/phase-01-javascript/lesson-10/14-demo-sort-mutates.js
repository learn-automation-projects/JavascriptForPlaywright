// DEMO (sirf padho aur dekho): sort ORIGINAL ko badalta hai + "column sorted hai?" test

// ---- 1) sort original array ko badal deta hai ----
const prices1 = [499, 150, 1299];
const sorted1 = prices1.sort((a, b) => a - b);
console.log("1) sorted1 =", sorted1);
console.log("   prices1 =", prices1, "← original bhi badal gaya!");

// ---- 2) toSorted: copy pe sort, original safe ----
const prices2 = [499, 150, 1299];
const sorted2 = prices2.toSorted((a, b) => a - b);
console.log("2) sorted2 =", sorted2);
console.log("   prices2 =", prices2, "← original same");

// ---- 3) Test: page ka column sorted hai? (page pe BUG hai: sorted nahi hai) ----

// ❌ Galat test: sort se expected banaya
const pageA = [499, 150, 1299];
const expectedA = pageA.sort((a, b) => a - b);  // pageA bhi sort ho gaya!
console.log("3) galat test → sorted?", pageA.join() === expectedA.join());

// ✅ Sahi test: toSorted se expected banaya
const pageColumn = [499, 150, 1299];          // page se aaya order (galat order)
const expectedB = pageColumn.toSorted((a, b) => a - b);
console.log("   sahi test  → sorted?", pageColumn.join() === expectedB.join());
console.log("   pageColumn =", pageColumn.join(), "| expected =", expectedB.join());


// join() kyun? Do arrays ko seedha === se compare karo toh hamesha false aata hai
// (jab tak dono same array na hon), chahe values same hon. === dekhta hai ki 
// “kya yeh wahi array hai?”, values nahi dekhta 
// (iska poora “kyun” 1.11 mein, reference wala concept). Isliye dono ko join() 
// se text banake compare kiya. Playwright mein iske liye expect(actual).toEqual(expected) hota hai,
//  jo values compare karta hai (Phase 2).

// 1) sorted1 = [ 150, 499, 1299 ]
//    prices1 = [ 150, 499, 1299 ] ← original bhi badal gaya!
// 2) sorted2 = [ 150, 499, 1299 ]
//    prices2 = [ 499, 150, 1299 ] ← original same
// 3) galat test → sorted? true
//    sahi test  → sorted? false
//    pageColumn = 499,150,1299 | expected = 150,499,1299