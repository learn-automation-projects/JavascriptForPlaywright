// DEMO: aapka sawaal — numbers + "Test" text ek saath sort
const items = ["101", "Test 101", "Test 10", "Test 22"];
console.log("default sort :", [...items].sort());

//default sort : [ '101', 'Test 10', 'Test 101', 'Test 22' ]

// Bonus: capital vs small letter
const mixedCase = ["test 5", "Test 5", "Zebra", "apple"];
console.log("case sort    :", [...mixedCase].sort());

//case sort    : [ 'Test 5', 'Zebra', 'apple', 'test 5' ]

// Bonus (preview): "Test 22" ko "Test 101" se pehle chahiye? → numeric: true
const natural = [...items].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
console.log("natural sort :", natural);

// natural sort : [ '101', 'Test 10', 'Test 22', 'Test 101' ]