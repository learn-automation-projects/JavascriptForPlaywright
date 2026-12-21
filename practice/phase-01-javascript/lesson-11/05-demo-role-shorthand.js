const role = "viewer";   // file ke upar (global) - jaise aapki 05 file mein line 7

function buildUser(name, email) {
  return { name, email, role };   // role shorthand: variable "role" dhoondha
}
console.log("1)", buildUser("Ravi", "ravi@test.com"));

function buildUser2(name, email) {
  const role = "admin";           // ab function ke andar bhi ek role
  return { name, email, role };
}
console.log("2)", buildUser2("Ravi", "ravi@test.com"));
