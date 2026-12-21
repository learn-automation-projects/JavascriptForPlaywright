/// Lesson 1.9 - Step 7: counter factory (closure with private, changing state)
// RULE: Guess (before run) → Actual (after run, copied exactly from screen) → ✅ or ❌ → Why

function createCounter() {
  let count = 0;                       // backpack item (in createCounter's room)

  return function () {
    count = count + 1;                 // updates the backpack item
    return count;
  };
}

const next = createCounter();          // factory runs ONCE → backpack A (count = 0)

console.log(next());                   // line 1 // 1
console.log(next());                   // line 2 // 2
console.log(next());                   // line 3 // 3

const nextOther = createCounter();     // factory runs AGAIN → backpack B (count = 0)

console.log(nextOther());              // line 4 // 1
console.log(next());                   // line 5 ⚠️ which backpack? // 4

// (a) Output (5 lines)
//   Guess:
// 1
// 2
// 3
// 1
// 4
//   Actual:
// 1
// 2
// 3
// 1
// 4
//   ✅ / ❌ : ✅ 

// (b) Why did line 2 print a NEW number and not 1 again? 
//     (Compare with Step 5, where  let cartCount = 0  was inside the test function.)
//   Why: kuki next function again call hua and usne createCounter isko call kiya and value function me update ho gai thi to updated value me 1 or add kiya

// (c) Why did line 4 start from 1 and not from 4?
//   Why: nextOther me again createCounter function chala first time to value 0 se start hui


// ===================== ⚠️ TRAP: keep it at the BOTTOM =====================
// (d) Can someone OUTSIDE read or change count directly?
//     Uncomment the line below, run, copy error name + message exactly.

console.log(count);

//   Guess (error name): ReferanceError count is not defined
//   Actual (copy exactly): ReferenceError: count is not defined
//   ✅ / ❌ : ✅
//   Why: kuki count variable function scoped tha but usse function ke bahar call kiya iss liye
//   Why is this GOOD? (1 line, compare with the "shared fridge" in Step 5)
//   Answer: count sirf createCounter() ke scope mein accessible hai. Bahar ka code ise directly change nahi kar sakta.
