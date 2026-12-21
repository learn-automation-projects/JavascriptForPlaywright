// r1-config.js – config department: 1 DEFAULT + 2 NAMED exports
console.log("   >> r1-config.js chali (sirf 1 baar dikhna chahiye)");

const secretToken = "abc123"; // export NAHI kiya → private (bahar nahi jaayega)

export const ENV = "staging";
export const TIMEOUT = 30000;

export default {
  baseURL: "https://staging.shop.com",
  hasToken: secretToken.length > 0,
};
