// 3 tarah ke import – path dekh ke pehchaano
import { makeEmail } from "./a1-local-helper.js"; // 1) ./ → apni file
import { faker } from "@faker-js/faker";          // 2) naam → node_modules (npm package)
import path from "node:path";                     // 3) node: → Node ke andar ka (built-in)

faker.seed(123); // same seed = same "random" data (1.2)
const name = faker.person.firstName();

console.log("1) local   :", makeEmail(name));
console.log("2) package :", name);
console.log("3) built-in:", path.join("tests", "login.spec.ts"));

// 1) local   : daryl@test.com
// 2) package : Daryl
// 3) built-in: tests\login.spec.ts

// Samjho:

// ./a1-local-helper.js → ./ hai, to yeh apni file hai. Ise .js ke saath likhna zaroori hai.
// "@faker-js/faker" → koi ./ nahi, sirf naam hai. Node node_modules\@faker-js\faker mein dhoondhta hai. Package ke naam mein .js nahi lagta.
// "node:path" → node: hai, to yeh Node ke andar ka hai. Install nahi karna padta.
// import path from "node:path" bina { } hai, yaani node:path ka default export (Step 5). path.join ne Windows ka \ khud lagaya.

// 1.2 se link: wahan require("@faker-js/faker") (CJS) likha tha. Yahan wahi package import se aaya. Faker asal mein ESM package hai, aur Node 22+ mein require se bhi chal jaata hai. Isi wajah se 1.2 mein woh chal gaya tha (detail Step 8 mein).