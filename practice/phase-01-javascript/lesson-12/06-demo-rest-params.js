// Lesson 1.12 - Step 6A DEMO: Rest parameters `...` (baaki sab EK THAILE mein)
// Run: node 06-demo-rest-params.js

// ---------- Part A: lamba -> chhota ----------
// LONG: function ek ARRAY maangta hai, call karne wale ko khud array banana padta hai
function sumArray(numbers) {
  let total = 0;
  for (const n of numbers) { total += n; }
  return total;
}
console.log("A1)", sumArray([10, 20, 30]));        // [ ] khud banaya

// SHORT: rest -> alag-alag values bhejo, function khud thaile (array) mein daal leta hai
function sum(...numbers) {
  console.log("    andar numbers =", numbers, "| array?", Array.isArray(numbers));
  let total = 0;
  for (const n of numbers) { total += n; }
  return total;
}
console.log("A2)", sum(10, 20, 30));               // [ ] nahi banaya
console.log("A3)", sum(5));                        // 1 value -> bhi array
console.log("A4)", sum());                         // kuch nahi -> KHAALI array (undefined nahi)

// ---------- Part B: pehle fixed params, phir "baaki sab" ----------
function logStep(testName, ...steps) {
  console.log("B) test:", testName, "| steps:", steps, "| kitne:", steps.length);
}
logStep("login", "open page", "fill email", "click submit");
logStep("logout");                                  // steps -> []

// ---------- Part C: arrow + rest + reduce (sabse chhota) ----------
const total = (...nums) => nums.reduce((acc, n) => acc + n, 0);
console.log("C1)", total(1, 2, 3, 4));

// ---------- Part D: spread aur rest SAATH (ulte kaam) ----------
const loadTimes = [1200, 3400, 900];
console.log("D1)", sum(...loadTimes));
// call pe   ...loadTimes  = SPREAD -> array khol ke 1200, 3400, 900 alag-alag bheje
// function mein ...numbers = REST  -> alag-alag aaye 1200, 3400, 900 ko wapas array mein bhara

// ---------- Part E: Playwright jaisa helper (fake page) ----------
const fakePage = {
  isVisible(selector) { return selector !== "#ads"; }, // #ads nahi dikhta
};
function checkAllVisible(page, ...selectors) {
  const hidden = selectors.filter((s) => !page.isVisible(s));
  return hidden.length === 0 ? "ALL VISIBLE" : `HIDDEN: ${hidden.join(", ")}`;
}
console.log("E1)", checkAllVisible(fakePage, "#email", "#password", "#login"));
console.log("E2)", checkAllVisible(fakePage, "#email", "#ads"));
