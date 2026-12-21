const testUser = { email: "qa1@example.com", role: "viewer" };
console.log("Before:", testUser);

testUser.role = "admin";             // changing a property INSIDE the object
console.log("After mutation:", testUser);

const browsers = ["chromium"];
browsers.push("firefox");            // adding an item to the array
console.log("Browsers:", browsers);

testUser = { email: "qa2@example.com", role: "viewer" };   // replacing the whole object
console.log("After reassign:", testUser);