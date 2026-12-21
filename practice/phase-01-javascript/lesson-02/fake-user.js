// Load the faker package from node_modules
const { faker } = require("@faker-js/faker");

// Seed: same seed number = same "random" data every run (reproducible)
faker.seed(123);

// Generate fake test data
console.log("Name :", faker.person.fullName());
console.log("Email:", faker.internet.exampleEmail());
console.log("Phone:", faker.phone.number());