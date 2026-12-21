// (a) Array preview
const browsers = ["chromium", "firefox", "webkit"];
console.log(browsers[0]); // chromium
console.log(browsers[2]); // webkit
console.log(browsers.length); // 3
console.log(browsers[3]); // undefined

// (b) Loop over table rows by index
const rows = ["Ravi", "Asha", "John"];
for (let i = 0; i < rows.length; i++) {
  console.log(`Row ${i}: ${rows[i]}`);
}
// Row 0: Ravi
// Row 1: Asha
// Row 2: John

// Round 1: i = 0 → 0 <= 3 true → prints Round 1 → i++ → i = 1
// Round 2: i = 1 → 1 <= 3 true → prints Round 1 → i++ → i = 2
// Round 3: i = 2 → 2 <= 3 true → prints Round 2 → i = 3
// Check: i = 4 → 4 <= 3 false → loop band → Loop finished

// (c) ⚠️ Off-by-one bug
for (let i = 0; i <= rows.length; i++) {
  console.log(`Row ${i}: ${rows[i]}`);
}
// Row 0: Ravi
// Row 1: Asha
// Row 2: John
// Row 3: undefined

// (i) Kitne rounds chalenge?: 5 round
// (ii) Aakhri line exactly kya print hogi?: Row 3: undefined
// (iii) Crash hoga ya nahi?: nahi