// Step 1A – stack: error KAHAN bana (file:line)
// Run: node a2-demo-stack.js

function findButton(name) {
  const error = new Error(`Button "${name}" not found`);
  return error;
}

function loginTest() {
  return findButton("Login");
}

const error = loginTest();

console.log("A) message:", error.message);
console.log("B) stack:");
console.log(error.stack);

/*
📖 Samjho (Step 1A – a2-demo-stack.js)

error.stack = error ka "rasta" (kaun kisko bula raha tha), UPAR se NEECHE padho:
  Line 1 : "Error: Button "Login" not found"  → name + ": " + message
  at findButton (...a2-demo-stack.js:5:17)   → error YAHAN bana (line 5, column 17)
  at loginTest  (...a2-demo-stack.js:10:10)  → findButton ko YAHAN se bulaya
  at Object.<anonymous> (...:13:15)          → loginTest ko file ki main line 13 se bulaya
  at Module._compile (node:internal/...)     → Node ki apni andar ki lines → SKIP karo

Golden rule (1.1 se): stack mein APNI file ka naam + line number dhoondho.
- "node:internal" wali lines Node ki hain, unhe ignore karo.
- Sabse upar wali apni line = jahan error bana. Neeche wali = kisne bulaya.

Playwright mein: test fail hone par report mein bhi yahi dikhta hai,
"Error: ..." + "at tests/login.spec.ts:12:5" → wahi line kholo.
*/
