// r2-users.js – test data: shared object + factory (Step 7)
export const adminUser = { email: "admin@test.com", role: "admin" };

export function createUser(overrides = {}) {
  return { email: "user@test.com", role: "viewer", ...overrides }; // har call pe NAYA object
}
