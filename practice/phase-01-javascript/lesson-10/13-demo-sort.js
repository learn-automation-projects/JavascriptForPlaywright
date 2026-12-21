// DEMO (sirf padho aur dekho): sort ke traps

// 1) Strings (naam) → sahi lagta hai
const browsers = ["webkit", "chromium", "firefox"];
console.log("1) names      :", browsers.sort());

// 2) Numbers bina compare function → ⚠️ TRAP
const times = [10, 9, 1, 100, 25];
console.log("2) default    :", times.sort());
console.log('   "10" < "9" ?', "10" < "9");   // text ki tarah compare (1.5 wala trap)

// 3) Compare function (a, b) => a - b → chhote se bada
const times2 = [10, 9, 1, 100, 25];
console.log("3) a - b      :", times2.sort((a, b) => a - b));

// 4) (a, b) => b - a → bade se chhota
const times3 = [10, 9, 1, 100, 25];
console.log("4) b - a      :", times3.sort((a, b) => b - a));

// 5) Compare function ka return kya batata hai? Ek jodi (pair) dekho:
console.log("5) a=10, b=9  → a - b =", 10 - 9, "→ positive → b (9) pehle aayega");
console.log("   a=1,  b=9  → a - b =", 1 - 9, "→ negative → a (1) pehle aayega");
