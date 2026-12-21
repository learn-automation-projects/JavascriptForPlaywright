// Lesson 1.1 -> 1.12: AB TAK ka har "chhota code" aur uska "lamba code"
// Run: node 00-short-vs-long-all.js
//
// Har section mein: LONG (lamba, har kaam alag) aur SHORT (chhota). Dono ka output SAME aata hai.
// Har section `{ }` block mein hai (1.3 block scope), taaki variable naam dobara use ho sakein.
// Chhota code samajh na aaye -> yahan uska LONG roop dhoondho.

const show = (label, long, short) =>
  console.log(label.padEnd(30), "| LONG:", JSON.stringify(long), "| SHORT:", JSON.stringify(short));

console.log("================ 1.1 / 1.4 : Text ================");
{
  // 1) Template literal
  const name = "Asha", count = 3;
  const long = "User " + name + " has " + count + " tests";
  const short = `User ${name} has ${count} tests`;
  show("1) template literal", long, short);
}

console.log("================ 1.5 : Operators ================");
{
  // 2) += aur ++
  let a = 5; a = a + 1;
  let b = 5; b += 1;            // b++ bhi same
  show("2) a = a + 1  ->  a += 1", a, b);
}
{
  // 3) Ternary
  const status = 200;
  let long;
  if (status === 200) { long = "PASS"; } else { long = "FAIL"; }
  const short = status === 200 ? "PASS" : "FAIL";
  show("3) if/else -> ternary", long, short);
}
{
  // 4) ?? (sirf null/undefined pe default)
  const retries = undefined;
  let long;
  if (retries === null || retries === undefined) { long = 2; } else { long = retries; }
  const short = retries ?? 2;
  show("4) if null/undef -> ??", long, short);
}
{
  // 5) || (koi bhi falsy pe default)
  const title = "";
  let long;
  if (!title) { long = "Untitled"; } else { long = title; }
  const short = title || "Untitled";
  show("5) if falsy -> ||", long, short);
}
{
  // 6) ?. (optional chaining)
  const user = {};               // address nahi hai
  let long;
  if (user.address !== undefined && user.address !== null) { long = user.address.city; } else { long = undefined; }
  const short = user.address?.city;
  show("6) if exists -> ?.", long, short);
}
{
  // 7) ??= (khaali ho toh hi bharo)
  const c1 = { timeout: undefined };
  if (c1.timeout === null || c1.timeout === undefined) { c1.timeout = 30000; }
  const c2 = { timeout: undefined };
  c2.timeout ??= 30000;
  show("7) if empty set -> ??=", c1.timeout, c2.timeout);
}
{
  // 8) && short-circuit (sach ho tabhi kaam karo)
  const isLoggedIn = true;
  let long = "-", short = "-";
  if (isLoggedIn) { long = "open dashboard"; }
  isLoggedIn && (short = "open dashboard");
  show("8) if -> &&", long, short);
}

console.log("================ 1.7 / 1.10 : Loops vs array methods ================");
const prices = [100, 250, 0, 400];
{
  // 9) for (index) -> for..of
  let long = 0;
  for (let i = 0; i < prices.length; i++) { long = long + prices[i]; }
  let short = 0;
  for (const p of prices) { short += p; }
  show("9) for(i) -> for..of", long, short);
}
{
  // 10) map (har item badlo)
  const long = [];
  for (const p of prices) { long.push(p * 2); }
  const short = prices.map((p) => p * 2);
  show("10) for+push -> map", long, short);
}
{
  // 11) filter (kuch items rakho)
  const long = [];
  for (const p of prices) { if (p > 0) { long.push(p); } }
  const short = prices.filter((p) => p > 0);
  show("11) for+if+push -> filter", long, short);
}
{
  // 12) find (pehla match)
  let long;
  for (const p of prices) { if (p > 200) { long = p; break; } }
  const short = prices.find((p) => p > 200);
  show("12) for+if+break -> find", long, short);
}
{
  // 13) some / every
  let longSome = false;
  for (const p of prices) { if (p === 0) { longSome = true; break; } }
  const shortSome = prices.some((p) => p === 0);
  show("13) for+flag -> some", longSome, shortSome);
}
{
  // 14) reduce (sab jod do)
  let long = 0;
  for (const p of prices) { long += p; }
  const short = prices.reduce((acc, p) => acc + p, 0);
  show("14) for+total -> reduce", long, short);
}
{
  // 15) chaining (beech ke variables hata do)
  const positives = prices.filter((p) => p > 0);
  const doubled = positives.map((p) => p * 2);
  const long = doubled.reduce((acc, p) => acc + p, 0);
  const short = prices.filter((p) => p > 0).map((p) => p * 2).reduce((acc, p) => acc + p, 0);
  show("15) temp vars -> chain", long, short);
}
{
  // 16) at(-1) (aakhri item)
  const long = prices[prices.length - 1];
  const short = prices.at(-1);
  show("16) [length-1] -> at(-1)", long, short);
}

console.log("================ 1.8 : Functions ================");
{
  // 17) Function ke 4 roop (sab same kaam)
  function double1(x) { return x * 2; }            // declaration
  const double2 = function (x) { return x * 2; };  // expression
  const double3 = (x) => { return x * 2; };        // arrow (full)
  const double4 = (x) => x * 2;                    // arrow (short, return apne aap)
  show("17) function -> arrow short", double1(5), double4(5));
  show("17b) expression / arrow full", double2(5), double3(5));
}
{
  // 18) Arrow se object return
  const long = (role) => { return { role: role }; };
  const short = (role) => ({ role });              // ( ) zaroori + shorthand
  show("18) return {} -> ({ })", long("admin"), short("admin"));
}
{
  // 19) Default parameter
  function longFn(role) { if (role === undefined) { role = "viewer"; } return role; }
  function shortFn(role = "viewer") { return role; }
  show("19) if undefined -> = default", longFn(), shortFn());
}
{
  // 20) Callback: naam se bhejna vs seedha likhna
  const isPositive = (p) => p > 0;
  const long = prices.filter(isPositive);          // pehle naam banaya, phir bheja
  const short = prices.filter((p) => p > 0);       // seedha andar likh diya
  show("20) named fn -> inline arrow", long, short);
}

console.log("================ 1.10 / 1.11 : Copy + spread ================");
{
  // 21) Array copy
  const long = prices.slice();
  const short = [...prices];
  show("21) slice() -> [...arr]", long, short);
}
{
  // 22) Object copy + override
  const base = { role: "viewer", active: true };
  const long = Object.assign({}, base, { role: "admin" });
  const short = { ...base, role: "admin" };
  show("22) Object.assign -> { ...obj }", long, short);
}

console.log("================ 1.11 : Object shorthand ================");
{
  // 23) Property shorthand
  const email = "qa@test.com", role = "admin";
  const long = { email: email, role: role };
  const short = { email, role };
  show("23) { email: email } -> { email }", long, short);
}
{
  // 24) Computed key
  const field = "status";
  const long = {}; long[field] = "failed";
  const short = { [field]: "failed" };
  show("24) obj[field]=v -> { [field] }", long, short);
}
{
  // 25) Method shorthand
  const long = { open: function () { return "opened"; } };
  const short = { open() { return "opened"; } };
  show("25) open: function -> open()", long.open(), short.open());
}
{
  // 26) for..in -> for..of + entries + [k, v]
  const results = { login: "passed", cart: "failed" };
  const long = [];
  for (const key in results) { long.push(key + "=" + results[key]); }
  const short = [];
  for (const [k, v] of Object.entries(results)) { short.push(`${k}=${v}`); }
  show("26) for..in -> entries [k,v]", long, short);
}

console.log("================ 1.12 : Destructuring ================");
const user = { email: "qa@test.com", role: "admin", use: { viewport: { width: 1280 } } };
{
  // 27) Object destructuring
  const long1 = user.email; const long2 = user.role;
  const { email, role } = user;
  show("27) obj.key -> { key }", [long1, long2], [email, role]);
}
{
  // 28) Rename
  const long = user.role;
  const { role: userRole } = user;
  show("28) rename { role: userRole }", long, userRole);
}
{
  // 29) Default
  const long = user.timeout === undefined ? 30000 : user.timeout;
  const { timeout = 30000 } = user;
  show("29) default { timeout = 30000 }", long, timeout);
}
{
  // 30) Nested
  const long = user.use.viewport.width;
  const { use: { viewport: { width } } } = user;
  show("30) a.b.c -> nested { }", long, width);
}
{
  // 31) Missing object -> ?? {}
  const found = undefined;                          // jaise find ne kuch nahi diya
  const long = found === undefined || found === null ? "no-email" : (found.email ?? "no-email");
  const { email = "no-email" } = found ?? {};
  show("31) safe -> = obj ?? {}", long, email);
}
{
  // 32) Array destructuring
  const browsers = ["chromium", "firefox", "webkit"];
  const long1 = browsers[0]; const long3 = browsers[2];
  const [first, , third] = browsers;
  show("32) arr[0], arr[2] -> [a, , c]", [long1, long3], [first, third]);
}
{
  // 33) Swap
  let x1 = "staging", y1 = "prod";
  const temp = x1; x1 = y1; y1 = temp;              // LONG: temp variable
  let x2 = "staging", y2 = "prod";
  [x2, y2] = [y2, x2];                              // SHORT
  show("33) temp swap -> [a, b] = [b, a]", [x1, y1], [x2, y2]);
}
{
  // 34) Params destructuring + default
  function longFn(u) { const role = u.role === undefined ? "viewer" : u.role; return role; }
  function shortFn({ role = "viewer" }) { return role; }
  show("34) param u.role -> ({ role })", longFn({}), shortFn({}));
}
{
  // 35) Playwright style: callback + destructured param
  const fixtures = { page: "PAGE", request: "REQ" };
  function test(title, callback) { return callback(fixtures); }
  function longTest(all) { const request = all.request; return request; }
  const long = test("t", longTest);
  const short = test("t", ({ request }) => request);
  show("35) test(fn) -> ({ request }) =>", long, short);
}


// ## **📝 1.1 / 1.4: Text**

// | # | Lamba                              | Chhota                            |
// | - | ---------------------------------- | --------------------------------- |
// | 1 | `"User " + name + " has " + count` | `` `User ${name} has ${count}` `` |

// ## **➕ 1.5: Operators**

// \| # | Lamba | Chhota |\
// \|---|---|---|\
// \| 2 | `a = a + 1` | `a += 1` / `a++` |\
// \| 3 | `if (s === 200) { r = "PASS" } else { r = "FAIL" }` | `s === 200 ? "PASS" : "FAIL"` |\
// \| 4 | `if (x === null || x === undefined) { r = 2 } else { r = x }` | `x ?? 2` |\
// \| 5 | `if (!title) { r = "Untitled" } else { r = title }` | `title || "Untitled"` |\
// \| 6 | `if (user.address !== undefined && user.address !== null) { r = user.address.city }` | `user.address?.city` |\
// \| 7 | `if (c.timeout === null || c.timeout === undefined) { c.timeout = 30000 }` | `c.timeout ??= 30000` |\
// \| 8 | `if (isLoggedIn) { doIt() }` | `isLoggedIn && doIt()` |

// ## **🔁 1.7 / 1.10: Loops vs Array Methods**

// | #  | Lamba                                                      | Chhota                                 |
// | -- | ---------------------------------------------------------- | -------------------------------------- |
// | 9  | `for (let i = 0; i < arr.length; i++) { ... arr[i] }`      | `for (const p of arr) { ... p }`       |
// | 10 | `for` + `push(p * 2)`                                      | `arr.map((p) => p * 2)`                |
// | 11 | `for` + `if (p > 0)` + `push`                              | `arr.filter((p) => p > 0)`             |
// | 12 | `for` + `if` + `break`                                     | `arr.find((p) => p > 200)`             |
// | 13 | `for` + `flag = true` + `break`                            | `arr.some((p) => p === 0)`             |
// | 14 | `let total = 0; for (...) total += p`                      | `arr.reduce((acc, p) => acc + p, 0)`   |
// | 15 | `const a = ...filter; const b = a.map; const c = b.reduce` | `arr.filter(...).map(...).reduce(...)` |
// | 16 | `arr[arr.length - 1]`                                      | `arr.at(-1)`                           |

// ## **🔧 1.8: Functions**

// | #  | Lamba                                                           | Chhota                         |
// | -- | --------------------------------------------------------------- | ------------------------------ |
// | 17 | `function double(x) { return x * 2; }`                          | `const double = (x) => x * 2;` |
// | 18 | `(role) => { return { role: role }; }`                          | `(role) => ({ role })`         |
// | 19 | `function f(role) { if (role === undefined) role = "viewer"; }` | `function f(role = "viewer")`  |
// | 20 | `const isPositive = (p) => p > 0; arr.filter(isPositive)`       | `arr.filter((p) => p > 0)`     |

// ### **#17 ke 4 roop (same kaam)**

// | Type                 | Code                                              |
// | -------------------- | ------------------------------------------------- |
// | Function Declaration | `function double1(x) { return x * 2; }`           |
// | Function Expression  | `const double2 = function (x) { return x * 2; };` |
// | Arrow – Full         | `const double3 = (x) => { return x * 2; };`       |
// | Arrow – Short        | `const double4 = (x) => x * 2;`                   |

// ## **📋 1.10 / 1.11: Copy + Spread**

// | #  | Lamba                                        | Chhota                       |
// | -- | -------------------------------------------- | ---------------------------- |
// | 21 | `arr.slice()`                                | `[...arr]`                   |
// | 22 | `Object.assign({}, base, { role: "admin" })` | `{ ...base, role: "admin" }` |

// ## **📦 1.11: Object Shorthand**

// | #  | Lamba                                 | Chhota                                      |
// | -- | ------------------------------------- | ------------------------------------------- |
// | 23 | `{ email: email, role: role }`        | `{ email, role }`                           |
// | 24 | `const o = {}; o[field] = "failed";`  | `{ [field]: "failed" }`                     |
// | 25 | `{ open: function () { ... } }`       | `{ open() { ... } }`                        |
// | 26 | `for (const key in obj) { obj[key] }` | `for (const [k, v] of Object.entries(obj))` |

// ## **🎁 1.12: Destructuring**

// | #  | Lamba                                                          | Chhota                                           |
// | -- | -------------------------------------------------------------- | ------------------------------------------------ |
// | 27 | `const email = user.email; const role = user.role;`            | `const { email, role } = user;`                  |
// | 28 | `const userRole = user.role;`                                  | `const { role: userRole } = user;`               |
// | 29 | `const t = user.timeout === undefined ? 30000 : user.timeout;` | `const { timeout = 30000 } = user;`              |
// | 30 | `const width = user.use.viewport.width;`                       | `const { use: { viewport: { width } } } = user;` |
// | 31 | `const email = found ? found.email : "no-email";`              | `const { email = "no-email" } = found ?? {};`    |
// | 32 | `const a = arr[0]; const c = arr[2];`                          | `const [a, , c] = arr;`                          |
// | 33 | `const temp = x; x = y; y = temp;`                             | `[x, y] = [y, x];`                               |
// | 34 | `function f(u) { const role = u.role; }`                       | `function f({ role = "viewer" })`                |
// | 35 | `function myTest(all) { const request = all.request; }`        | `test("t", ({ request }) => ...)`                |

// ## **💡 Pattern Pehchaano**

// | Pattern                   | Short Syntax     | Kaam                                          |
// | ------------------------- | ---------------- | --------------------------------------------- |
// | Template Literal          | `` `${value}` `` | String mein variables daalna                  |
// | Fallback (null/undefined) | `??`             | Value missing ho toh default                  |
// | Truthy Fallback           | `\\|\\|`         | Falsy value ho toh default                    |
// | Optional Chaining         | `?.`             | Property safely access karna                  |
// | Increment                 | `++`             | Value 1 se badhana                            |
// | Ternary                   | `? :`            | Short if/else                                 |
// | Array Transformation      | `map()`          | Har item ko transform karna                   |
// | Filtering                 | `filter()`       | Condition wale items rakhna                   |
// | Search                    | `find()`         | Pehla matching item dena                      |
// | Checking                  | `some()`         | Koi ek condition match karta hai?             |
// | Accumulation              | `reduce()`       | Values ko ek result mein combine karna        |
// | Copy                      | `...`            | Array/object copy ya merge                    |
// | Object Destructuring      | `{ }`            | Object se properties nikaalna                 |
// | Array Destructuring       | `[ ]`            | Array se positions nikaalna                   |
// | Object Shorthand          | `{ email }`      | `email: email` ka shortcut                    |
// | Parameter Destructuring   | `({ request })`  | Function argument object se property nikaalna |

// Agar chaho, main isi exact table format mein aage ke **1.12 se 1.15 ke naye JavaScript patterns** bhi add karta rahunga.