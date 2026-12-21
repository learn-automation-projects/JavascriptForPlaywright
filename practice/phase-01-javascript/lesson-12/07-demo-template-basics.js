// Lesson 1.12 - Step 7A DEMO: Template literals deeper (lamba -> chhota)
// Run: node 07-demo-template-basics.js
//
// Template literal = backtick ` ` wali string. Isme ${ } ek "khaali dabba" hai,
// jisme JavaScript ka koi bhi EXPRESSION (jo value de) daal sakte ho.

const testName = "login";
const passed = 8;
const total = 10;

// ---------- Part A: `+` jodna (lamba) -> template (chhota) ----------
// LONG: har tukda + se jodo, spaces khud yaad rakho
const msgLong = "Test " + testName + ": " + passed + "/" + total + " passed";
// SHORT: ek hi string, beech mein ${ }
const msgShort = `Test ${testName}: ${passed}/${total} passed`;
console.log("A1)", msgLong);
console.log("A2)", msgShort);
console.log("A3) same?", msgLong === msgShort);

// A1) Test login: 8/10 passed
// A2) Test login: 8/10 passed
// A3) same? true

// ---------- Part B: ${ } ke andar EXPRESSION (sirf variable nahi) ----------
// B1) math
console.log("B1)", `Failed: ${total - passed}`);

// B2) method call
console.log("B2)", `Name: ${testName.toUpperCase()} | letters: ${testName.length}`);

// B3) ternary (1.5) -> if/else ka chhota roop
// LONG
let statusLong;
if (passed === total) {
  statusLong = "ALL PASS";
} else {
  statusLong = "SOME FAIL";
}
console.log("B3a)", `Result: ${statusLong}`);
// SHORT: ternary seedha ${ } ke andar
console.log("B3b)", `Result: ${passed === total ? "ALL PASS" : "SOME FAIL"}`);

// B4) function call
const percent = (p, t) => Math.round((p / t) * 100);
console.log("B4)", `Pass rate: ${percent(passed, total)}%`);

// B5) ?? default (1.5) -> value na ho toh backup
const env = undefined;
console.log("B5)", `Env: ${env ?? "staging"}`);

// Dabbe mein kya	            Code	                                            Output    
// math	                      ${total - passed}	                                2
// method	                    ${testName.toUpperCase()}	                        LOGIN
// ternary	                  ${passed === total ? "ALL PASS" : "SOME FAIL"}	  SOME FAIL
// function call	            ${percent(passed, total)}%	                      80%
// ?? backup	                ${env ?? "staging"}	                              staging

// ---------- Part C: ⚠️ object / array ko ${ } mein daalna ----------
const user = { email: "qa@test.com", role: "admin" };
const tags = ["smoke", "login"];

console.log("C0)", user);                              // C0) { email: 'qa@test.com', role: 'admin' }

console.log("C1)", `User: ${user}`);                   // ⚠️ [object Object]
console.log("C2)", `User: ${JSON.stringify(user)}`);   // fix: JSON string banao

console.log("C3)", `Tags: ${tags}`);                   // array -> comma se juda (no space)
console.log("C4)", `Tags: ${tags.join(" | ")}`);       // fix: apna separator

// C0) { email: 'qa@test.com', role: 'admin' }
// C1) User: [object Object] 
// C2) User: {"email":"qa@test.com","role":"admin"}
// C3) Tags: smoke,login
// C4) Tags: smoke | login

// ---------- Part D: multi-line string ----------
// LONG: \n (new line) + jodna
const reportLong = "Suite: smoke\n" + "Passed: " + passed + "\n" + "Total: " + total;
// SHORT: backtick mein seedha Enter dabao
const reportShort = `Suite: smoke
Passed: ${passed}
Total: ${total}`;
console.log("D1)");
console.log(reportLong);
// D1)
// Suite: smoke
// Passed: 8
// Total: 10
console.log("D2) same?", reportLong === reportShort);
// D2) same? true
// ⚠️ Andar ke spaces bhi string ka hissa ban jaate hain
const indented = `Line 1
    Line 2`;
console.log("D3)");
console.log(indented);

// D3)
// Line 1
//     Line 2

// ---------- Part E: ⚠️ quote galat toh ${ } kaam nahi karta ----------
console.log("E1)", "Hello ${testName}");   // double quote  -> jaisa likha waisa
console.log("E2)", 'Hello ${testName}');   // single quote  -> jaisa likha waisa
console.log("E3)", `Hello ${testName}`);   // backtick       -> value bhari

// E1) Hello ${testName}
// E2) Hello ${testName}
// E3) Hello login