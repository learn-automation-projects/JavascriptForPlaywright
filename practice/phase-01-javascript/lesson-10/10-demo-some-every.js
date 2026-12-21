// DEMO (sirf padho aur dekho): some pehle TRUE pe rukta hai, every pehle FALSE pe
const prices = [499, 0, 1299, 799];

console.log("---- some: koi price 0 hai? ----");
const anyZero = prices.some((p, i) => {
  const answer = p === 0;
  console.log(`  round ${i}: p = ${p} → return ${answer}`);
  return answer;
});
console.log("anyZero =", anyZero);

console.log("---- every: saari price > 0 hain? ----");
const allPositive = prices.every((p, i) => {
  const answer = p > 0;
  console.log(`  round ${i}: p = ${p} → return ${answer}`);
  return answer;
});
console.log("allPositive =", allPositive);


// ---- some: koi price 0 hai? ----
//   round 0: p = 499 → return false
//   round 1: p = 0 → return true
// anyZero = true
// ---- every: saari price > 0 hain? ----
//   round 0: p = 499 → return true
//   round 1: p = 0 → return false
// allPositive = false

// 📋 Ek line mein
// Method	      Sawaal	          true kab?	              Kahan rukta hai
// some	        koi bhi match?	  kam se kam ek true	    pehle true pe
// every	      saare match?	    har round true	        pehle false pe