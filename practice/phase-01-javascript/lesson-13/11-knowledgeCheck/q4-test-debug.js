// Q4 – "Debug test": browser dikhna chahiye (headless: false)
// (c) tak MAT badlo. (c) mein SIRF ✏️ wali 2 lines badalni hain.
import { settings } from "./q4-settings.js";

// before:
// settings.headless = false;                                 // ✏️ (1) ← BUG yahan
// console.log("debug test: headless =", settings.headless); // ✏️ (2)

const debugSettings = { ...settings, headless: false };
console.log("debug test: headless =", debugSettings.headless);