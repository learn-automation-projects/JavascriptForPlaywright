// test-data/users.js – test users (sirf PADHNE ke liye, badalna nahi – Step 7)
export const adminUser = { email: "admin@test.com", password: "Admin@123" };
export const viewerUser = { email: "viewer@test.com", password: "Viewer@123" };

/*
📖 Samjho (Step 9A – test-data/users.js)
- 2 NAMED exports: adminUser, viewerUser.
- Tests inhe sirf PADHTE hain (Step 7 ka rule). Badalna ho to apni copy: { ...adminUser, password: "New@1" }.
- Shared object mutate kiya → doosre tests ko bhi badla hua milega → flaky.
*/
