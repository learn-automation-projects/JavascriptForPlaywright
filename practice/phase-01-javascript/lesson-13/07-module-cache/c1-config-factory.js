// FIX: object nahi, object BANANE wala function export karo (1.11 data factory)
console.log(">> c1-config-factory.js chali");

const defaultConfig = { env: "staging", retries: 0 };

export function createConfig(overrides = {}) {
  return { ...defaultConfig, ...overrides }; // har call pe NAYA object
}
