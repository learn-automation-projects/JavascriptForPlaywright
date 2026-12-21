// DEMO: (b) wali aapki 2 lines, bina function ke. Sirf statusCodes ka data badla hai.
const statusCodes = [200, 201, 200];    // saare codes OK hain (koi fail nahi)

const anyFailed = statusCodes.some((sc) => sc > 400);
const allOk = statusCodes.every((sc) => sc > 400);

console.log("Any failed?", anyFailed);
console.log("All OK?", allOk);
