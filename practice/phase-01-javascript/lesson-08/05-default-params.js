// Lesson 1.8 - Step 5: default parameters + missing / extra arguments

function openPage(path, browser = "chromium") {
  console.log(`Opening ${path} on ${browser}`);
}

openPage("/login", "firefox");          // call 1
openPage("/login");                     // call 2: browser missing
openPage();                             // call 3: both missing
openPage("/cart", "webkit", "extra");   // call 4: one extra argument

// (a) Output guess for the 4 calls, line by line:
// Opening /login on firefox
// Opening /login on chromium
// Opening undefined on chromium
// Opening /cart on webkit

// (b) ⚠️ Add these 2 calls at the bottom. Guess each output first, then run:
//     openPage("/home", undefined);
//     openPage("/home", null);
openPage("/home", undefined);
openPage("/home", null);

// Opening /home on chromium
// Opening /home on null

// (c) YOUR CODE (write below this comment):
//   1. Write buildEmail(prefix, domain = "test.com") that RETURNS prefix + "@" + domain
//   2. const e1 = buildEmail("qa");
//      const e2 = buildEmail("qa", "mail.com");
//   3. Print e1, then e2
//   Expected output (must match EXACTLY):
//   qa@test.com
//   qa@mail.com

function buildEmail(prefix, domain = "test.com") {
  return `${prefix}@${domain}`
}

const e1 = buildEmail("qa");
const e2 = buildEmail("qa", "mail.com");

console.log(e1); //qa@test.com
console.log(e2); //qa@mail.com