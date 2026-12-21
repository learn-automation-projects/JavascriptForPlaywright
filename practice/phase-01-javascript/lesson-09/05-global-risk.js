// Lesson 1.9 - Step 5: global (module-level) variable shared by tests = risky
// RULE: Guess (before run) → Actual (after run, copied exactly) → ✅ or ❌ → Why

// before
// let cartCount = 0;                     // ❌ shared fridge: every "test" can change it

function testAddOneItem() {            // pretend this is test A
  // after
  let cartCount = 0; 
  cartCount = cartCount + 1;
  console.log(`Test A expects 1, got ${cartCount}`);
}

function testAddTwoItems() {           // pretend this is test B
  // after
  let cartCount = 0; 
  cartCount = cartCount + 2;
  console.log(`Test B expects 2, got ${cartCount}`);
}
// before
// testAddOneItem();
// testAddTwoItems();
// After
testAddTwoItems();
testAddOneItem();

// (a) Output (2 lines). Which test "fails" (expected ≠ got)?
//   Guess:
//  Test A expects 1, got 1
//  Test B expects 2, got 3
//   Actual:
//  Test A expects 1, got 1
//  Test B expects 2, got 3
//   ✅ / ❌ : ✅
//   Failing test: Test B, Test A changes global cartCount to 1. Test B starts from 1, not 0, so it becomes 3.


// (b) Swap the 2 call lines above (testAddTwoItems first, then testAddOneItem). Run again.

//   Actual output:
//  Test B expects 2, got 2
//  Test A expects 1, got 3

//   Failing test now: Test A
//   What does this show? (1 line) The tests depend on shared global state, so their output changes depending on execution order.


// (c) FIX (edit the ORIGINAL code above, do not make copies):
//     1. Comment the global line:   // before: let cartCount = 0;
//     2. Make  let cartCount = 0;  the FIRST line inside BOTH test functions
//     Run again.
//   Actual output:
//  Test A expects 1, got 1
//  Test B expects 2, got 2

//   Why do both tests pass now? (1-2 lines, use the "room" story):
//   Why: Har function ka apna room hai aur dono rooms mein apna-apna cartCount variable hai. Dono variables independently 0 se start hote hain, isliye ek test doosre test ki value change nahi kar sakta.
