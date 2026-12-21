// Lesson 1.11 - Knowledge check REVIEW DEMO: Q4 fix ko poora check karo (adminUser bhi dekho)
const sharedTestUser = { name: "QA Bot", role: "viewer" };

// Aapka version:
function withAdminRole(user, value) {
  const newSharedTestUser = { ...user }
  newSharedTestUser.role = value;
  return newSharedTestUser;
}
const adminUser = withAdminRole(sharedTestUser, "viewer");
console.log("1) shared =", sharedTestUser.role, "| adminUser =", adminUser.role);

// Spec wala version (signature same, andar ki line badli):
function withAdminRoleFixed(user) {
  return { ...user, role: "admin" };
}
const adminUser2 = withAdminRoleFixed(sharedTestUser);
console.log("2) shared =", sharedTestUser.role, "| adminUser2 =", adminUser2.role);
