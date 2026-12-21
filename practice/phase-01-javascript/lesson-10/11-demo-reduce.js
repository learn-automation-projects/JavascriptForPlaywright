// DEMO (sirf padho aur dekho): reduce = calculator ka running total
// Aap dukaan pe bill bana rahe ho. Calculator 0 se shuru hota hai. Har item pe:

// display pe jo number hai (abhi tak ka total) + naye item ka price → naya total display pe.

// Aakhri item ke baad display pe jo number hai, wahi final total.

// reduce = yahi calculator. Do naye shabd:

// accumulator (acc) = calculator ka display, ab tak ka jama total.
// initial value = calculator kahan se shuru hua (yahan 0).

const prices = [100, 250, 50];

const total = prices.reduce((acc, price, index) => {
  // newAcc variable ku banya jab acc me total aa raha hai
  // answer: acc apne aap nahi badhta. Woh sirf isliye badhta hai kyunki hum return karte hain,
  // aur reduce us return ko agle round ka acc bana deta hai. Return bhool gaye toh:
  // prices.reduce((acc, p) => { acc + p; }, 0);   // undefined
  // acc + p calculate toh hua, par return nahi hua. Toh agle round mein acc = undefined, aur end mein bhi undefined
  const newAcc = acc + price;
  console.log(`  round ${index}: acc = ${acc}, price = ${price} → return ${newAcc}`);
  return newAcc;
}, 0);   // ← 0 = initial value (calculator yahan se shuru)

console.log("total =", total);

const total = prices.reduce((acc, price) => acc + price, 0);
//                           ↑ display      ↑ naya item  ↑ initial value (shuru 0 se)

//   round 0: acc = 0, price = 100 → return 100
//   round 1: acc = 100, price = 250 → return 350
//   round 2: acc = 350, price = 50 → return 400
// total = 400