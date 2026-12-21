const config = {
  retries: 0,        // user wants NO retries
  baseURL: "",       // empty on purpose
  headless: false,   // user wants to SEE the browser
};

// (a) retries
console.log(config.retries || 2); //2
console.log(config.retries ?? 2); //0

// (b) baseURL
console.log(config.baseURL ?? "https://default.com"); // ""

// (c) headless
console.log(config.headless || true); // true
console.log(config.headless ?? true); // false

// (d) property that does not exist (think 1.4)
console.log(config.timeout ?? 30000); //30000