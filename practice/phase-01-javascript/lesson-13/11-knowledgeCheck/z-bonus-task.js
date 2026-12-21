// ============================================================
// BONUS (optional) – run order + error type   Run: node z-bonus-task.js
// Is file ka CODE mat badlo – sirf guess + run.
// ============================================================

console.log("B1 start");

import cfg, { ENV } from "./z-bonus-config.js"; // cfg default

console.log("B2", ENV, cfg.retries);
console.log("B3", __dirname); // ← dhyaan
console.log("B4 end");

// ------------------------------------------------------------
// Bonus (a) Pehle yeh batao: POORA output kis ORDER mein aayega? (har line exact; error aaye to error ka NAAM + MESSAGE)
//     Guess:
// B0 config loaded
// B1 start
// B2 staging 2
// ReferenceError: __dirname is not defined in ES module scope
//     Actual: (B-lines + error wali line)
// B0 config loaded
// B1 start
// B2 staging 2
// ReferenceError: __dirname is not defined in ES module scope
//     ✅ / ❌: ✅ 

// Bonus (b) Why (2 lines): "B0" sabse pehle kyun? Aur error se pehle wali lines kyun chali?
//     Jawab: B0 sabse pehle isliye print hota hai kyunki ESM imports pehle load aur execute hote hain, uske baad main file ka code execute hota hai.
// Error se pehle wali lines chalti hain kyunki __dirname tak execution successfully ho chuka hota hai; error aane ke baad aage ka code ruk jaata hai.

// Bonus (c) Line "B3" ko ESM ke sahi tareeke se kaise likhoge? (sirf likho, file mat badlo)
//     Jawab:
// import { fileURLToPath } from "node:url";
// import { dirname } from "node:path";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);
// ------------------------------------------------------------
