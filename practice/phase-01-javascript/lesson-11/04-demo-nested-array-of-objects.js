// Lesson 1.11 - Step 4 DEMO: nested objects + array of objects (sirf padho + run karo)

// ---------- Part 1: object ke andar object ----------
const config = {
  dev: { baseURL: "https://dev.myapp.com", timeout: 10000 },
  staging: { baseURL: "https://staging.myapp.com", timeout: 30000 },
};

console.log("1)", config.dev);                 // andar wala poora object
console.log("2)", config.dev.baseURL);         // ek level aur andar
const env = "staging";
console.log("3)", config[env].timeout);        // bracket (variable) + dot
console.log("4)", config["staging"]["baseURL"]); // bracket + bracket (same kaam)
console.log("5)", config.qa?.baseURL);         // qa env nahi → ?. bachata hai

// Nested value update bhi same tareeke se
config.dev.timeout = 15000;
console.log("6)", config.dev);

// Bahut gehra nesting: Node 2 level ke baad [Object] likh deta hai (data hai, bas print chhota)
const deep = { a: { b: { c: { d: "found" } } } };
console.log("7)", deep);
console.log("8)", deep.a.b.c.d);

// ---------- Part 2: array of objects (test users ki list) ----------
const users = [
  { name: "Asha", role: "admin", active: true },
  { name: "Ravi", role: "viewer", active: false },
  { name: "Neha", role: "editor", active: true },
];

console.log("9)", users[1]);                   // index se poora object
console.log("10)", users[1].name);             // phir dot se value
console.log("11)", users.length);

// 1.10 ke methods ab objects pe:
const admin = users.find((u) => u.role === "admin");
console.log("12)", admin);                     // find → pehla matching OBJECT
console.log("13)", admin.name);

const activeNames = users.filter((u) => u.active).map((u) => u.name);
console.log("14)", activeNames);               // filter → objects, map → sirf naam

console.log("15)", users.find((u) => u.role === "superadmin")?.name);  // no match → undefined
