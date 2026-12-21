// ============================================================
// Step 4 TASK – Part 1: users department (ESM named export)
// Is file ko seedha run nahi karna. Ise e2-task.js chalayegi.
// ============================================================

// (a) Kaam: neeche ki teeno cheezon ko export karo.
//     Rule: SHORT (inline) form – har line ke SHURU mein `export` likho.
//     Neeche `export { ... }` wali list NAHI banani.

export const adminUser = { email: "admin@test.com", role: "admin" };
export const viewerUser = { email: "viewer@test.com", role: "viewer" };

export function buildEmail(name) {
  return `${name}@test.com`;
}
