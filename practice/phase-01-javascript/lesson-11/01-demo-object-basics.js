// Lesson 1.11 - Step 1 DEMO: object basics (sirf padho + run karo)

const testUser = {
  email: "admin@test.com",
  password: "Admin@123",
  role: "admin",
  age: 30,
  isActive: true,
  browsers: ["chromium", "firefox"],
};

console.log("1)", testUser);              // poora object
console.log("2)", testUser.email);        // dot se ek value
console.log("3)", testUser.age + 1);      // value number hai, maths chalega
console.log("4)", testUser.browsers[1]);  // value array hai, index chalega
console.log("5)", typeof testUser);       // 1.4 yaad: "object"

// Jo key hai hi nahi:
console.log("6)", testUser.phone);        // undefined (error NAHI)
console.log("7)", testUser.Email);        // undefined (E capital: key case-sensitive)

// undefined ke andar aur ghuse toh crash. 1.5 ka ?. bachata hai:
console.log("8)", testUser.address?.city); // undefined (safe)
console.log("9)", testUser.address.city);  // ⚠️ TypeError (isliye last line)


// 1) {
//   email: 'admin@test.com',
//   password: 'Admin@123',
//   role: 'admin',
//   age: 30,
//   isActive: true,
//   browsers: [ 'chromium', 'firefox' ]
// }
// 2) admin@test.com
// 3) 31
// 4) firefox
// 5) object
// 6) undefined
// 7) undefined
// 8) undefined
// TypeError: Cannot read properties of undefined (reading 'city')

// Interview sawaal: “Object mein jo key nahi hai, use padho toh kya hota hai?”
// Jawab: undefined milta hai, error nahi. Error tab aata hai jab undefined ke andar aur padho (obj.missing.x). Java mein aisi galti pe compile error aata, JS chupchaap undefined de deta hai.