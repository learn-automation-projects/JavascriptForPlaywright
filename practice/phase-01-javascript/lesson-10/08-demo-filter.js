// DEMO (sirf padho aur dekho): filter har round mein true/false dekhta hai
const loadTimes = [1200, 3500, 800];

const slow = loadTimes.filter((t, index) => {
  const answer = t > 3000;
  console.log(`  round ${index}: t = ${t} → return ${answer} → ${answer ? "RAKHO" : "PHENKO"}`);
  return answer;
});

console.log("slow      =", slow);
console.log("loadTimes =", loadTimes);
