// Lesson 1.11 - Step 2 DEMO: bracket notation (sirf padho + run karo)

// Sawaal: “Dot aur bracket notation mein kya farq hai? Bracket kab zaroori hai?”
// Jawab: Value same milti hai. Bracket 2 jagah zaroori hai: (1) key ka naam variable mein ho (config[env]), (2) key mein -/space ho (headers["Content-Type"]). Dot ke baad JS hamesha literal naam dhoondhta hai.

const user = { email: "qa@test.com", role: "tester" }; 

// 1) Dot aur bracket: same kaam
console.log("1)", user.email, "|", user["email"]); // 1) qa@test.com | qa@test.com

// 2) Key ka naam ek VARIABLE mein hai (dynamic key)
const field = "role";
console.log("2)", user[field]);   // field ki VALUE "role" use hui → user["role"] // 2) tester
console.log("3)", user.field);    // ⚠️ "field" naam ki key dhoondhi → undefined // 3) undefined

// 3) Environment config: env ke hisaab se URL chuno
const baseUrls = {
  dev: "https://dev.myapp.com",
  staging: "https://staging.myapp.com",
  prod: "https://myapp.com",
};
const env = process.env.ENV ?? "dev";   // ENV set nahi kiya → "dev"
console.log("4) env =", env, "→", baseUrls[env]); // 4) env = dev → https://dev.myapp.com
console.log("5)", baseUrls["staging"]); // 5) https://staging.myapp.com
console.log("6)", baseUrls["qa"]);      // aisa env hi nahi → undefined // 6) undefined

// 4) Key mein - ya space ho toh object banate waqt quotes, padhte waqt bracket
const headers = {
  'Content-Type': 'application/json',
  'x-api-key': 'test-key-123',
  'user name': 'qa-bot'
};

console.log("7)", headers["Content-Type"]); // 7) application/json
console.log("8)", headers["user name"]); // 8) qa-bot
console.log("9)", headers);
// {
//   'Content-Type': 'application/json',
//   'x-api-key': 'test-key-123',
//   'user name': 'qa-bot'
// }

// ⚠️ Dot se - wali key padhi toh JS ise MINUS samajhta hai:
//    headers.Content - Type  →  (headers.Content) minus (Type)
console.log("10)", headers.Content-Type); // ReferenceError: Type is not defined
