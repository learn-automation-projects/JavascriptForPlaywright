const testUser = { name: "Ravi", email: "ravi@test.com" };
let assignee = null;           // deliberately "no one"

//error nahi aaya. 1.3 mein jab koi variable declare hi nahi tha, 
// tab ReferenceError aaya tha. Lekin object ki missing property padhne pe 
// JS chup-chaap undefined de deta hai.
console.log(testUser.phone);
console.log(typeof testUser.phone);

console.log(assignee);
console.log(typeof assignee);