// Lesson 1.11 - Step 3 DEMO: add / update / delete + key check (sirf padho + run karo)

const user = { email: "qa@test.com", role: "viewer" };
console.log("1) start  :", user);

// ADD: jo key nahi hai, usme value daalo → nayi key ban jaati hai
user.password = "Pass@123";
user["login-count"] = 0;          // - wali key → bracket
console.log("2) add    :", user);

// UPDATE: jo key pehle se hai, usme value daalo → purani value replace
user.role = "admin";
console.log("3) update :", user);

// DELETE: key + value dono hata do
delete user.password;
console.log("4) delete :", user);
console.log("5) password ab:", user.password);

// 1) start  : { email: 'qa@test.com', role: 'viewer' }
// 2) add    : {
//   email: 'qa@test.com',
//   role: 'viewer',
//   password: 'Pass@123',
//   'login-count': 0
// }
// 3) update : {
//   email: 'qa@test.com',
//   role: 'admin',
//   password: 'Pass@123',
//   'login-count': 0
// }
// 4) delete : { email: 'qa@test.com', role: 'admin', 'login-count': 0 }
// 5) password ab: undefined

// const object? Andar badal sakte ho (1.3: mutation), naya object assign nahi.

// ---------- Key hai ya nahi? ----------
const settings = { headless: false, slowMo: undefined };

console.log("6)  settings.headless :", settings.headless);    // false (key HAI)
console.log("7)  settings.slowMo   :", settings.slowMo);      // undefined (key HAI, value undefined)
console.log("8)  settings.video    :", settings.video);       // undefined (key hai hi NAHI)

console.log("9)  'slowMo' in settings :", "slowMo" in settings);   // true
console.log("10) 'video' in settings  :", "video" in settings);    // false
console.log("11) Object.hasOwn(settings, 'slowMo'):", Object.hasOwn(settings, "slowMo"));
console.log("12) Object.hasOwn(settings, 'video') :", Object.hasOwn(settings, "video"));

// ⚠️ in vs hasOwn ka ek farq: har object ko JS kuch "built-in" cheezein deta hai (jaise toString)
console.log("13) 'toString' in settings          :", "toString" in settings);
console.log("14) Object.hasOwn(settings,'toString'):", Object.hasOwn(settings, "toString"));

// Kab kya use karein:

// Tool	                        Kya check karta hai	                    Use
// obj.key !== undefined	    value undefined nahi hai	            jab sirf value chahiye
// "key" in obj	                key hai (built-in bhi gina jaata hai)	chalta hai, par 13) wala dhyan rakhna
// Object.hasOwn(obj, "key")	key aapke object mein khud hai	        ✅ safe choice, yahi prefer karo