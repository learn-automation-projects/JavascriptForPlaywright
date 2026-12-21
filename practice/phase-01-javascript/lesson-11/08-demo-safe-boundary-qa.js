// Lesson 1.11 - Step 8 REVIEW DEMO: addTokenSafe ko DOOSRE data pe chalao

// Aapka version (Accept haath se likha):
function addTokenSafe(headers) {
  headers = { Accept: 'application/json', Authorization: 'Bearer xyz' }
  return headers;
}
// headers se padh ke banaya version:
function addTokenSafe2(headers) {
  return { Accept: headers.Accept, Authorization: "Bearer xyz" };
}

const htmlHeaders = { Accept: "text/html" };   // ⚠️ naya data: Accept alag hai
console.log("1) aapka version :", addTokenSafe(htmlHeaders));
console.log("2) headers.Accept:", addTokenSafe2(htmlHeaders));
