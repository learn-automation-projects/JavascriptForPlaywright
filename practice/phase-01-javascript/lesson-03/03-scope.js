const env = "staging";

if (env === "staging") {
  var dbName = "staging_db";      // var inside a block
  let apiToken = "temp-123";      // let inside a block
  console.log("Inside block:", dbName, apiToken);
}

console.log("Outside block (var):", dbName);
// console.log("Outside block (let):", apiToken);

function login() {
  var sessionId = "abc-999";      // var inside a FUNCTION
  console.log("Inside function:", sessionId);
}

login();
console.log("Outside function:", sessionId);