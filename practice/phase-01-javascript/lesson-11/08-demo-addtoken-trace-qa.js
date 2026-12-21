// Lesson 1.11 - Step 8 REVIEW DEMO: addToken ke andar kya ho raha hai? (print karke dekho)

function addToken(headers) {
  console.log("  [andar] 2) function ko mila headers =", headers);
  console.log("  [andar] 3) headers === baseHeaders ?", headers === baseHeaders);
  headers.Authorization = "Bearer abc";
  console.log("  [andar] 4) badlav ke baad headers   =", headers);
  return headers;
}

const baseHeaders = { Accept: "application/json" };
console.log("1) call se PEHLE baseHeaders =", baseHeaders);

const authHeaders = addToken(baseHeaders);

console.log("5) call ke BAAD baseHeaders  =", baseHeaders);
console.log("6) authHeaders === baseHeaders ?", authHeaders === baseHeaders);

// 1) call se PEHLE baseHeaders = { Accept: 'application/json' }
//   [andar] 2) function ko mila headers = { Accept: 'application/json' }
//   [andar] 3) headers === baseHeaders ? true
//   [andar] 4) badlav ke baad headers   = { Accept: 'application/json', Authorization: 'Bearer abc' }
// 5) call ke BAAD baseHeaders  = { Accept: 'application/json', Authorization: 'Bearer abc' }
// 6) authHeaders === baseHeaders ? true