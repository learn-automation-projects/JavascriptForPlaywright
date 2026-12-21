// 2 asli scenario – fake "tests" (functions) jo ek ke baad ek chalte hain
import { adminUser, headers } from "./d4-shared-test-data.js";

// ---------- Scenario 1: change password test ----------
function testChangePassword() {
  adminUser.password = "NewPass@456"; // ❌ shared object badal diya
  console.log("TEST 1 change password: done");
}

function testLogin() {
  const ok = adminUser.password === "Pass@123"; // server pe asli password yahi hai
  console.log(ok);
  console.log("TEST 2 login with", adminUser.password, "→", ok ? "PASS" : "FAIL");
}

// ---------- Scenario 2: API token test ----------
function testWithToken() {
  headers.Authorization = "Bearer abc123"; // ❌ shared headers mein token daal diya
  console.log("TEST 3 api with token: done");
  console.log(headers.Authorization);
}

function testWithoutTokenShouldFail() {
  const blocked = !("Authorization" in headers); // expect: token NAHI hona chahiye
  console.log("TEST 4 no-token api →", blocked ? "PASS (401 mila)" : "FAIL (token chala gaya!)");
}

testChangePassword();
testLogin();
testWithToken();
testWithoutTokenShouldFail();

// TEST 1 change password: done
// false
// TEST 2 login with NewPass@456 → FAIL
// TEST 3 api with token: done
// Bearer abc123
// TEST 4 no-token api → FAIL (token chala gaya!)