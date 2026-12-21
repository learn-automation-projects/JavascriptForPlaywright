// Lesson 1.12 - Step 4 DOUBT DEMO: callback + destructuring, 5 seedhiyon (levels) mein
// Run: node 04-demo-callback-ladder.js

const toolbox = { page: "PAGE-TOOL", request: "REQUEST-TOOL", baseURL: "https://qa.app.com" };

// ---------- Level 1: normal function, object bheja ----------
function worker1(box) {
  console.log("L1) worker1 ko mila box =", box);
}
worker1(toolbox); // box = toolbox

// ---------- Level 2: wahi function, par box KHOLA (destructuring) ----------
function worker2({ request }) { // jaise: const { request } = toolbox;
  console.log("L2) worker2 ne nikaala request =", request);
}
worker2(toolbox);

// ---------- Level 3: ek MANAGER function jo worker ko khud call karta hai ----------
function manager(title, worker) { // worker = jo bhi function humne bheja
  console.log("L3) manager: title =", title);
  worker(toolbox);               // manager ne worker ko call kiya, toolbox diya
}
manager("API test", worker2);    // worker2 ka NAAM bheja (call nahi kiya, () nahi lagaya)

// ---------- Level 4: worker ko naam ki jagah SEEDHA likh diya (inline arrow) ----------
manager("API test inline", ({ request }) => {
  console.log("L4) inline worker ne nikaala request =", request);
});

// ---------- Level 5: wahi cheez, Playwright ke naam ke saath ----------
function test(title, callback) {           // manager  -> test
  const fixtures = toolbox;                // toolbox  -> fixtures
  console.log("L5) ▶", title);
  callback(fixtures);                      // worker(toolbox) -> callback(fixtures)
}
test("create user API", ({ request }) => {
  console.log("L5) test ke andar request =", request);
});
