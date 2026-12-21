// Step 1B – built-in error types (sab ek hi "Error family" ke hain)
// Run: node b1-demo-built-in-types.js

const e1 = new Error("General problem");
const e2 = new TypeError("Wrong type used");
const e3 = new ReferenceError("Variable not found");
const e4 = new SyntaxError("Code grammar is wrong");
const e5 = new RangeError("Number out of allowed range");

// LONG: har error ke liye alag line
console.log("LONG");
console.log(e1.name, "|", e1.message);
console.log(e2.name, "|", e2.message);
console.log(e3.name, "|", e3.message);
console.log(e4.name, "|", e4.message);
console.log(e5.name, "|", e5.message);

// SHORT: sab ko array mein rakho, for..of se ek-ek padho (1.7 + 1.10)
console.log("SHORT");
const errors = [e1, e2, e3, e4, e5];
for (const error of errors) {
  console.log(error.name, "|", error.message);
}

/*
📖 Samjho (Step 1B – b1-demo-built-in-types.js)

Sab errors ka DHAANCHA same hai: name + message + stack.
Sirf "name" (type) badalta hai. Type dekh ke turant samajh aata hai ki galti KIS tarah ki hai:

| name            | Kab aata hai (JS khud banata hai)                         | Aapne kab dekha                         |
|-----------------|-----------------------------------------------------------|-----------------------------------------|
| ReferenceError  | Variable mila hi nahi (declare nahi / TDZ)                | 1.1 process/document, 1.3 TDZ, 1.13 require in ESM |
| TypeError       | Value hai, par galat type pe kaam kiya                    | undefined.goto (1.12), const reassign (1.3), "x is not iterable" |
| SyntaxError     | Code ka grammar galat (JS padh hi nahi paaya)             | 1.3 redeclare, 1.13 import in CJS        |
| RangeError      | Number allowed range se bahar                             | NAYA → b2 file ("=".repeat(-1))         |
| Error           | General error (jab hum khud banate hain)                  | Step 2 mein throw karenge               |

LONG vs SHORT: output same hai. SHORT mein 5 lines ki jagah ek loop.
*/
