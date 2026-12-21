// Lesson 1.12 - Step 4B DOUBT DEMO: colon `:` = ke DAAYE (banana) vs BAAYE (kholna)
// Run: node 04-demo-colon-two-sides.js

const fakePage = { type: "fake browser tab" };

// ---------- Part A: object BANANA (= ke right side) -> 1.11 wala key: value ----------
const fixtures = { page: fakePage };
//                 key  : value (variable fakePage ki value)
console.log("A1) fixtures =", fixtures);
console.log("A2) keys     =", Object.keys(fixtures)); // key ka naam "page" hai, "fakePage" nahi

// ---------- Part B: object KHOLNA (= ke left side) -> destructuring ----------
const { page } = fixtures; // key "page" dhoondho -> same naam ka variable
console.log("B1) page =", page);

// ---------- Part C: kholte waqt rename (left side pe colon) ----------
const { page: myTab } = fixtures; // key "page" uthao, variable ka naam myTab
console.log("C1) myTab =", myTab);

// ---------- Part D: agar variable ka naam pehle se "page" hota -> shorthand ----------
function buildFixtures() {
  const page = { type: "fake browser tab" }; // variable ka naam hi page
  return { page };                           // 1.11 shorthand = { page: page }
}
console.log("D1)", buildFixtures());
