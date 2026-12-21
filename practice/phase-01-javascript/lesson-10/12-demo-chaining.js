// DEMO (sirf padho aur dekho): chaining = ek method ka result → agle method mein
const results = [
  { name: "login",  status: "passed", time: 1200 },
  { name: "search", status: "failed", time: 3400 },
  { name: "cart",   status: "failed", time: 800 },
  { name: "logout", status: "passed", time: 500 },
];

// ---- Tareeka 1: alag-alag kadam (har kadam ka result print) ----
const step1 = results.filter((r) => r.status === "failed");
console.log("step1 (filter) =", step1);

const step2 = step1.map((r) => r.name);
console.log("step2 (map)    =", step2);

// ---- Tareeka 2: same kaam, chaining (ek saath) ----
const failedNames = results
  .filter((r) => r.status === "failed")   // array of 2 objects
  .map((r) => r.name);                    // array of 2 names
console.log("failedNames    =", failedNames);

// ---- 3 kadam: failed tests ka total time ----
const failedTime = results
  .filter((r) => r.status === "failed")   // [search, cart]
  .map((r) => r.time)                     // [3400, 800]
  .reduce((acc, t) => acc + t, 0);        // 4200
console.log("failedTime     =", failedTime);
