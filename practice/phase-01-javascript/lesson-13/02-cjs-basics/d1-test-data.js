// ============================================================
// Step 2 TASK – Part 1: test data department (EXPORT karna)
// Is file ko seedha run nahi karna. Ise d2-task.js chalayegi.
// ============================================================

const adminUser = { email: "admin@test.com", role: "admin" };
const viewerUser = { email: "viewer@test.com", role: "viewer" };

function buildEmail(name) {
  return `${name}@test.com`;
}

// ------------------------------------------------------------
// (a) Kaam: teeno cheezein (adminUser, viewerUser, buildEmail) counter pe rakho.
//     Rule: LONG form likhna hai, yaani har cheez `key: value` ke saath (jaise a1-math-long.js mein).
//     Neeche YOUR CODE wali jagah pe likho.

// YOUR CODE (a):

// module.exports = {
//   adminUser: adminUser,
//   viewerUser: viewerUser,
//   buildEmail: buildEmail
// };

module.exports = { adminUser, viewerUser, buildEmail };


// ------------------------------------------------------------
// (f) Yeh sabse LAST mein karna hai (pehle d2-task.js ke (b)–(e) poore karo).
//     Kaam: upar wale (a) ko SHORT form mein badlo (shorthand).

//     Rule: purani LONG wali lines delete mat karo, unke aage `// before:` likh ke comment kar do.
//     Phir `node d2-task.js` dobara chalao.
//     Pehle yeh batao: output badlega ya same rahega? (badlega / same): same
//     Actual: (d2 ka poora output copy karo)
// (b) admin@test.com
// (c) viewer qa@test.com
// (d) dev@test.com
// (e) undefined
//     ✅ / ❌: ✅ 
//     Why (1 line): kuki same object hi export kiya hai bs long se short me likha hai
// ------------------------------------------------------------
