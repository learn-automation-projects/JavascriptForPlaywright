const badgeText = "3";              // from textContent()

console.log(badgeText + 1); // 31
//-, *, / ke paas sirf ek hi kaam hai, math. Isliye woh string ko chup-chaap number mein badal dete hain.
console.log(badgeText - 1); // 3-1 = 2
console.log(badgeText * 2); // 3*2 = 6

console.log(Number(badgeText) + 1); // the correct way //4

console.log("Total: " + 5 + 5); // Total: 55
console.log("Total: " + (5 + 5)); // Total: 10