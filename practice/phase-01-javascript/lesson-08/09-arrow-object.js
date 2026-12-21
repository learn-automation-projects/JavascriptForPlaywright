// Lesson 1.8 - Step 9: arrow function returning an OBJECT (the { } trap)

// ✅ Full form: { } is the function body, return gives the object
const buildUserFull = (role) => {
  return { role: role, active: true };
};

// ⚠️ Short form attempt: are these { } an object... or a function body?
const buildUserShort = (role) => { role: role };

console.log(buildUserFull("admin"));
console.log(buildUserShort("admin"));

// RULE: after each run, write  Actual: ...  under your guess and mark ✅ or ❌

// (a) Line 1 output guess (copy the exact format Node prints):
//     Actual: {role: 'admin', active: true}

// (b) ⚠️ Line 2 output guess + why:
// Ek property wala version zyada khatarnaak hai, kyunki woh chup-chaap undefined deta hai. ({ role: role })
//     Actual: undefined kuki return statement nhi hai

// (c) YOUR CODE (write below this comment):
//   Write buildUserFixed as an arrow SHORT form (no return word) that returns { role: role, active: true }
//   Hint: wrap the object in ( )
//   Then:
//     const viewer = buildUserFixed("viewer");
//     console.log(viewer);
//   Expected output (must match EXACTLY):
// //   { role: 'viewer', active: true }

const buildUserFixed = (role) => ({ role: role, active: true });
// agar 2 property hai object me to () lagana jaroori hai tabhi js samjhega ye object hai body nhi
// otherwise Node seedha SyntaxError: Unexpected token ':' deta hai.
const viewer = buildUserFixed("viewer");
console.log(viewer); //{ role: 'viewer', active: true }