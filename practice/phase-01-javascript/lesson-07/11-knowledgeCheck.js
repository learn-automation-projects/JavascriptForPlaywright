const users = ["ravi", "asha", "john", "meera"];
for (let i = 1; i < users.length; i++) {
    console.log(i + ": " + users[i]);
}

// 1: asha
// 2: john
// 3: meera

// 3round
// Round	i	users[i]	Output
// 1	1	asha	1: asha
// 2	2	john	2: john
// 3	3	meera	3: meera

// Sirf loop ki starting value 1 se 0 kar do.

//*********************************************************************************/
const steps = ["open", "skip", "login", "error", "logout"];
for (const step of steps) {
    if (step === "skip") {
        continue;
    }
    if (step === "error") {
        break;
    }
    console.log("Step: " + step);
}
console.log("Run ended");

// Step: open
// Step: login
// Run ended

// agar continue karde to
// Step: open
// Step: login
// Step: logout
// Run ended

//*************************************************************************************/
const maxAttempts = 4;
const okAt = 9;
let attempt = 1;
let ok = false;
while (attempt <= maxAttempts) { // 1 2 3 4
    if (attempt === okAt) { // 2=2
        ok = true;
        break;
    }
    attempt++;
}
console.log(ok, attempt);

//**************************************************************************************/
const viewport = { width: 1280, height: 720 };
for (const key in viewport) {
    console.log(key + ": " + viewport[key]);
    console.log(viewport.key); // undefined
}

// width: 1280
// height: 720

const tags = ["smoke", "regression"];
for (const t in tags) {
    console.log(t);
}

// 0
// 1

//*****************************************************************************************/
let n = 5;
do {
    console.log("Ran with n = " + n);
    n++;
} while (n < 3);

// Ran with n = 5

//*****************************************************************************************/
const prices = [499, 0, 1299, 0, 250];
let total = 0;

for (let i = 0; i < prices.length; i++) {
    console.log(`Item ${i}: ${prices[i]}`);

    if(prices[i] !== 0){
        total = total + prices[i];
    }
}
console.log(`Total: ${total}`);


for (let i = 0; i < prices.length; i++) {
  if (prices[i] === 0) {
    continue;                     // guard first: skip the whole round
  }
  console.log(`Item ${i}: ${prices[i]}`);
  total = total + prices[i];      // or: total += prices[i]
}
console.log(`Total: ${total}`);

//****************************************************************************************/
let i = 0;
while (i < 4) { // 0, 1, 2, 3
  i++;
  if (i === 2) {
    continue;
  }
  console.log(i);
}

//1 3 4