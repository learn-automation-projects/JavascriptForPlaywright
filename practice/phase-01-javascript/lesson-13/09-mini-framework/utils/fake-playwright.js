// utils/fake-playwright.js – asli "@playwright/test" ki jagah NAKLI version
// (sirf Node mein chalane ke liye; asli wala browser kholta hai)

function createFakePage() {
  return {
    goto(url) {
      console.log(`  page.goto  → ${url}`);
    },
    fill(selector, value) {
      console.log(`  page.fill  → ${selector} = ${value}`);
    },
    click(selector) {
      console.log(`  page.click → ${selector}`);
    },
  };
}

export function test(title, callback) {
  console.log(`▶ TEST: ${title}`);
  const page = createFakePage(); // har test ko NAYA page (isolation – Step 7)
  callback({ page });            // fixtures object (1.12: ({ page }) => {})
  console.log("✔ done");
}

/*
📖 Samjho (Step 9A – utils/fake-playwright.js)
- Yeh asli "@playwright/test" ka NAKLI version hai, taaki Node mein bina browser ke chale.
- createFakePage export NAHI hua → private helper (bahar se koi use nahi kar sakta).
- test(title, callback):
    1) title print karta hai
    2) har test ko NAYA page deta hai (test isolation – ek test doosre ka data nahi chhuta)
    3) callback({ page }) → fixtures OBJECT bhejta hai; test file `({ page }) => {}` se usme se page nikaalti hai (1.12)
- Asli Playwright bhi yahi karta hai, bas asli browser page deta hai aur methods `async` hote hain (await – 1.15).
*/
