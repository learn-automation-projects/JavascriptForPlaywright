// ============================================================
// Step 5 TASK – Part 1: cart page department
// Is file ko seedha run nahi karna. Ise d2, d3, d4 chalayengi.
// ============================================================

const cartPage = {
  url: "/cart",
  add(item) {
    return `Added: ${item}`;
  },
};

// ------------------------------------------------------------
// (a) Kaam: `cartPage` ko is file ka DEFAULT export banao.
//     Rule: LONG form – object upar ban chuka hai, neeche alag line mein default export likho.

// YOUR CODE (a):
export default cartPage;

// Short form
// export default {
//   url: "/cart",
//   add(item) {
//     return `Added: ${item}`;
//   },
// };

// ------------------------------------------------------------
// (b) Kaam: ek NAMED export banao: naam `CART_TITLE`, value "My Cart".
//     Rule: inline form – ek hi line mein `export` + `const`.

// YOUR CODE (b):
export const CART_TITLE = "My Cart";
