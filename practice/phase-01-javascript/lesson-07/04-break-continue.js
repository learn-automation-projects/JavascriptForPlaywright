const buttons = [
  { name: "Save", disabled: false },
  { name: "Delete", disabled: true },
  { name: "Cancel", disabled: false },
];
for (const button of buttons) {
  if (button.disabled) {
    continue;                       // skip the rest of THIS round
  }
  console.log("Click " + button.name);
}

//Click Save
//Click Cancel

const results = ["pass", "pass", "fail", "pass"];
for (let i = 0; i < results.length; i++) {
  console.log(`Checking test ${i}`);
  if (results[i] === "fail") {
    console.log(`Test ${i} failed, stopping`);
    break;                          // exit the WHOLE loop now
  }
}
console.log("After loop");

// Checking test 0
// Checking test 1
// Checking test 2
// Test 2 failed stopping
// "After loop"