// DEMO (sirf padho aur dekho): find pehla match milte hi RUK jaata hai
const users = [
  { name: "Ravi", role: "viewer" },
  { name: "Asha", role: "admin" },
  { name: "Neha", role: "editor" },
  { name: "Karan", role: "admin" },
];

const admin = users.find((u, index) => {
  const answer = u.role === "admin";
  console.log(`  round ${index}: ${u.name} (${u.role}) → return ${answer}`);
  return answer;
});

console.log("admin =", admin);


//   round 0: Ravi(viewer) → return false
//   round 1: Asha(admin) → return true
// admin = { name: 'Asha', role: 'admin' }

// Kya hua:

// Round 0: Ravi admin nahi → false → aage badho.
// Round 1: Asha admin hai → true → find ruk gaya. Round 2 aur 3 (Neha, Karan) chale hi nahi. Output mein unki lines hi nahi hain! 👀
// admin mein Asha ka object aaya. [ ] brackets nahi hain, kyunki find array nahi, seedha item deta hai.
// Karan bhi admin tha, par woh nahi aaya. find = sirf pehla.

// Method	    Kuch match nahi hua toh
// filter	    [] (khaali array, safe)
// find	      undefined ⚠️
// findIndex	  -1