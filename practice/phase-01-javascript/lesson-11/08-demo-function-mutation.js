// Lesson 1.11 - Step 8 DEMO: function parameter + mutation trap (sirf padho + run karo)

// ---------- Part 1: primitive bheja → function ko COPY mili ----------
function addRetry(n) {
  n = n + 1;           // sirf function wali copy badli
  return n;
}
const retries = 2;
const newRetries = addRetry(retries);
console.log("1) retries =", retries, "| newRetries =", newRetries);

// ---------- Part 2: object bheja → function ko ADDRESS mila ----------
function makeAdmin(user) {
  user.role = "admin";   // address pe jaake ghar badla
  return user;
}
const asha = { name: "Asha", role: "viewer" };
const result = makeAdmin(asha);
console.log("2) asha   =", asha);            // ⚠️ original bhi badal gaya
console.log("3) result =", result);
console.log("4) result === asha :", result === asha);

// ---------- Part 3: parameter ko NAYA object diya → bahar asar NAHI ----------
function resetUser(user) {
  user = { name: "Guest", role: "guest" };  // sirf function ki chit pe naya address likha
  return user;
}
const ravi = { name: "Ravi", role: "viewer" };
const resetResult = resetUser(ravi);
console.log("5) ravi        =", ravi);         // original same
console.log("6) resetResult =", resetResult);

// 1) retries = 2 | newRetries = 3
// 2) asha   = { name: 'Asha', role: 'admin' }
// 3) result = { name: 'Asha', role: 'admin' }
// 4) result === asha : true

// 5) ravi        = { name: 'Ravi', role: 'viewer' }
// 6) resetResult = { name: 'Guest', role: 'guest' }

// ---------- Part 4: shared test data → flaky test ----------
const defaultUser = { name: "QA Bot", role: "viewer" };   // sab tests ka common data

function testAdminPage() {
  const u = makeAdmin(defaultUser);                 // ⚠️ shared object hi badal diya
  console.log("7) testAdminPage   :", u.role === "admin" ? "PASS" : "FAIL");
}
function testViewerCannotEdit() {
  console.log("8) testViewerCannotEdit: role =", defaultUser.role,
    "→", defaultUser.role === "viewer" ? "PASS" : "FAIL");
}
testViewerCannotEdit();   // pehle chalaya
testAdminPage();
testViewerCannotEdit();   // order badla: admin test ke BAAD chalaya


// 8) testViewerCannotEdit: role = viewer → PASS
// 7) testAdminPage   : PASS
// 8) testViewerCannotEdit: role = admin → FAIL

// ---------- Part 5: fix → function NAYA object banaye, original ko haath na lagaye ----------
function makeAdminSafe(user) {
  return { name: user.name, role: "admin" };   // naya { } = naya ghar
}
const neha = { name: "Neha", role: "viewer" };
const nehaAdmin = makeAdminSafe(neha);
console.log("9)  neha      =", neha);
console.log("10) nehaAdmin =", nehaAdmin);
console.log("11) nehaAdmin === neha :", nehaAdmin === neha);

// 9)  neha      = { name: 'Neha', role: 'viewer' }
// 10) nehaAdmin = { name: 'Neha', role: 'admin' }
// 11) nehaAdmin === neha : false