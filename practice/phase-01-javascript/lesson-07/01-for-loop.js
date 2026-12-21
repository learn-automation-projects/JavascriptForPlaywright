// (a) Count 1 to 3
for (let user = 1; i <= 3; i++) {
  console.log("Round " + i);
}
console.log("Loop finished");
//Round 1, Round 2, Round 3, Loop finished
//i ki value 4 thi jab close hua loop

// (b) Same test for 4 users
for (let user = 1; user <= 4; user++) {
  console.log(`Login test for user ${user}`);
}
// Round 1: user = 1 → 1 <= 3 true → prints Round 1 → user++  → user = 2
// Round 2: user = 2 → 2 <= 3 true → prints Round 2 → user = 3
// Round 3: user = 3 → 3 <= 3 true → prints Round 3 → user = 4
// Round 4: user = 4 → 4 <= 4 true → prints Round 4 → user = 5
// Check: user = 5 → 5 <= 4 false → loop band → Loop finished
//Login test for user 1, Login test for user 2,Login test for user 3,Login test for user 4


// (c) Counting down (i-- means user = i - 1)
for (let sec = 3; sec >= 1; sec--) {
  console.log(sec);
}
console.log("Go!");
//3, 2, 1, Go!