// Step 7 TASK – "Admin test": isko admin user chahiye tha
// (c) tak is file ko MAT badlo. (c) mein sirf ✏️ wali 2 lines badalni hain.
import { viewerUser } from "./e1-test-data.js";

// before:
// viewerUser.role = "admin";                           // ✏️ (1) ← BUG yahan: shared object badal diya
// console.log("admin test  : role =", viewerUser.role); // ✏️ (2)

const adminUser = {...viewerUser, role: "admin"};
console.log("admin test  : role =", adminUser.role);