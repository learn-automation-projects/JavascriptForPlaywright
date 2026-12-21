// Lesson 1.11 - Step 6 DEMO: Object.keys / values / entries (sirf padho + run karo)

const headers = {
  "Content-Type": "application/json",
  Accept: "application/json",
  "x-api-key": "test-key-123",
};

// ---------- 1) Teen methods: teeno ARRAY return karte hain ----------
const keys = Object.keys(headers);
const values = Object.values(headers);
const entries = Object.entries(headers);
console.log("1) keys   :", keys);
console.log("2) values :", values);
console.log("3) entries:", entries);
console.log("4) kitne headers?", keys.length);   // object ki "length" nikalne ka tareeka
console.log("5) headers.length:", headers.length); // ⚠️ object ki length nahi hoti

// ---------- 2) Array mila → 1.10 ke saare methods chalenge ----------
console.log("6)", Object.keys(headers).includes("Accept"));
console.log("7)", Object.values(headers).filter((v) => v === "application/json").length);

// ---------- 3) entries + for..of: key aur value ek saath ----------
for (const [key, value] of Object.entries(headers)) {
  console.log("8)", key, "→", value);
}
// [key, value] = har entry (2 items ka chhota array) ko 2 naam de diye. Detail 1.12 mein.

// ---------- 4) 1.7 ka for..in: sirf KEY milti hai, value khud nikalni padti ----------
for (const key in headers) {
  console.log("9)", key, "→", headers[key]);
}

// ---------- 5) Object.fromEntries: entries ka ULTA (array → object) ----------
const masked = Object.fromEntries(
  Object.entries(headers).map(([key, value]) =>
    key === "x-api-key" ? [key, "****"] : [key, value]
  )
);
console.log("10)", masked);
console.log("11) original:", headers["x-api-key"]);   // original nahi badla
