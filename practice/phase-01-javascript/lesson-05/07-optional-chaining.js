const response = {
  user: {
    name: "Ravi",
    address: { city: "Delhi" },
  },
};

// API sent an empty response (no user)
const emptyResponse = {};

console.log(response.user.address.city);          // (a) "Delhi"
console.log(emptyResponse.user);                  // (b) undefined
console.log(emptyResponse.user?.address?.city);   // (c) undefined 
console.log(emptyResponse.user?.name ?? "Unknown"); // (d) Unknown 

// ⚠️ Trap: no ?. this time
console.log(emptyResponse.user.address);          // (e) TypeError   
console.log("Last line");