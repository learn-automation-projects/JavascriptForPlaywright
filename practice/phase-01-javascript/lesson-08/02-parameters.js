// Lesson 1.8 - Step 2: parameters (blanks) vs arguments (filled values)

function login(username, password) {
  console.log(`Typing username: ${username}`);
  console.log(`Typing password: ${password}`);
  console.log("Click Login");
}

login("admin", "Admin@123");
console.log("---");
login("viewer", "View@456");

// (a) Parameters of login are: ...
//     Arguments in the FIRST call are: ...

// (a) PARAMETERS:
// username, password

// First call ke ARGUMENTS:
// "admin", "Admin@123"

// Mapping:
// "admin"     → username
// "Admin@123" → password

// (b) Trace + output guess
//     Call 1: username = ..., password = ... → prints: 
// Call 1:
// username = "admin"
// password = "Admin@123"
//
// Prints:
// Typing username: admin
// Typing password: Admin@123
// Click Login
// ---
// Call 2:
// username = "viewer"
// password = "View@456"
//
// Prints:
// Typing username: viewer
// Typing password: View@456
// Click Login


// (c) ⚠️ Add this call at the bottom: login("Admin@123", "admin");
//     Output guess + why:
// Output:
// Typing username: Admin@123
// Typing password: admin
// Click Login

// JavaScript arguments ko position ke according assign karta hai.
// First argument → username
// Second argument → password

// JavaScript automatically identify nahi karta ki kaunsa username
// hai aur kaunsa password. Position matter karti hai.