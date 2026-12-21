// DEMO (sirf padho aur dekho): some/every ka true/false hum USE kaise karte hain

// Page se aayi prices (socho allTextContents() + map ke baad)
const prices = [499, 0, 1299];

// 1) true/false ko const mein rakho (naam se pata chale kya check kiya)
const allPositive = prices.every((p) => p > 0);
console.log("allPositive =", allPositive);

// 2) if/else (1.6) se faisla lo: test PASS ya FAIL
if (allPositive) {
  console.log("✅ TEST PASSED: saari prices 0 se zyada hain");
} else {
  // 3) fail hua toh filter se dikhao KAUN si galat hai (bug report ke liye)
  const badPrices = prices.filter((p) => p <= 0);
  console.log("❌ TEST FAILED: galat prices mili →", badPrices);
}

// 4) Doosra check: koi bhi API request fail hui?
const statusCodes = [200, 201, 200];
const anyFailed = statusCodes.some((c) => c >= 400);
console.log("anyFailed =", anyFailed);
console.log(anyFailed ? "❌ Koi API fail hui" : "✅ Saari API calls OK");

// allPositive = false
// ❌ TEST FAILED: galat prices mili → [ 0 ]
// anyFailed = false
// ✅ Saari API calls OK