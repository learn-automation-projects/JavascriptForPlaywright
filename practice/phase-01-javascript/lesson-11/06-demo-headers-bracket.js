// Lesson 1.11 - Step 6 DOUBT DEMO: response.headers()[name] ko tod ke samjho

// Playwright ka response object kuch aisa hota hai (yahan nakli/fake bana rahe hain).
// headers() ek METHOD hai (Step 5 wala method shorthand), jo headers ka OBJECT return karta hai.
const response = {
  status: 200,
  headers() {
    return { "content-type": "application/json", server: "nginx" };
  },
};

// ---------- Tukda 1: response.headers() → kya return hua? ----------
const allHeaders = response.headers();
console.log("1) response.headers() =", allHeaders);

// ---------- Tukda 2: us object pe [name] (Step 2: key variable mein hai) ----------
const name = "content-type";
console.log("2) allHeaders[name]   =", allHeaders[name]);

// ---------- Dono tukde ek line mein (same kaam, bina beech ke variable) ----------
console.log("3) response.headers()[name] =", response.headers()[name]);

// ---------- Loop mein: har round name badalta hai ----------
const expectedHeaders = { "content-type": "application/json", server: "nginx" };
for (const [name, value] of Object.entries(expectedHeaders)) {
  const actual = response.headers()[name];
  console.log("4) name =", name, "| expected =", value, "| actual =", actual, "|", actual === value ? "PASS" : "FAIL");
}

// ⚠️ Galat tareeke:
console.log("5) response.headers.name   =", response.headers.name);   // () bhool gaye → function pe .name
console.log("6) response.headers().name =", response.headers().name); // "name" naam ki key dhoondhi


// 1) response.headers() = { 'content-type': 'application/json', server: 'nginx' }
// 2) allHeaders[name]   = application/json
// 3) response.headers()[name] = application/json
// 4) name = content-type | expected = application/json | actual = application/json | PASS
// 4) name = server | expected = nginx | actual = nginx | PASS
// 5) response.headers.name   = headers
// 6) response.headers().name = undefined