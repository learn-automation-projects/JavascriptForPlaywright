// utils/email.js – unique email banane wala helper (1.9 closure)
export function createEmailGenerator(prefix) {
  let count = 0; // private – bahar se koi chhu nahi sakta
  return function () {
    count++;
    return `${prefix}${count}@test.com`;
  };
}

// Ek hi generator poore run ke liye (cache → sab files ko SAME milega – Step 7)
export const nextEmail = createEmailGenerator("qa");

/*
📖 Samjho (Step 9A – utils/email.js)
- createEmailGenerator = 1.9 ka CLOSURE: `count` private hai, har call pe +1.
- nextEmail EK hi baar bana (file ek hi baar chalti hai – cache). Isliye har test file ko WAHI generator milta hai
  → count sab files mein aage badhta hai → qa1, qa2, qa3... UNIQUE emails. Yeh cache ka ACHHA use hai.
- Naya `node` run = naya cache = count phir 1 se.
*/
