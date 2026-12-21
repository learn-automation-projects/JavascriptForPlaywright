// Q5 – NAKLI @playwright/test (is file ko MAT badlo)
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
  callback({ page: createFakePage() });
  console.log("✔ done");
}
