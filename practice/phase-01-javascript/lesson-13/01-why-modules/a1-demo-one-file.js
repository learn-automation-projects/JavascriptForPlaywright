// ONE big file: login test + cart test together

const user = { email: "admin@test.com" }; // login test ka user
console.log("Login test:", user.email);

const user = { email: "buyer@test.com" }; // cart test ka user (same naam!)
console.log("Cart test:", user.email);

// SyntaxError: Identifier 'user' has already been declared
// yaha pr reassignmet wala error ku nhi