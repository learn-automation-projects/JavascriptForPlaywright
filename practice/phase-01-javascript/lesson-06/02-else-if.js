// (a) HTTP statusCode category
const statusCode = 404;

if (statusCode >= 500) {
  console.log("Server error 🔥");
} else if (statusCode >= 400) {
  console.log("Client error ❌");
} else if (statusCode >= 300) {
  console.log("Redirect ↪️");
} else if (statusCode >= 200) {
  console.log("Success ✅");
} else {
  console.log("Unknown status");
}

//"Client error ❌"

// (c) ⚠️ Page load time check (in milliseconds)
const loadTime = 1200;

if (loadTime >= 3000) {
  console.log("Very slow 🐌");
} else if (loadTime >= 1000) {
  console.log("Slow 🐢");
} else {
  console.log("Fast ⚡");
}

//"Slow 🐢"