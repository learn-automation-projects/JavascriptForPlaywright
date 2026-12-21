// DEMO (sirf padho aur dekho): same callback, map vs filter ki tokri (basket) mein kya jaata hai
const loadTimes = [1200, 3500, 800];

console.log("---- map ----");
const fromMap = loadTimes.map((t) => {
  const answer = t > 3000;
  console.log(`  t = ${t} → callback return ${answer} → tokri mein daala: ${answer}`);
  return answer;
});
console.log("map ki tokri    =", fromMap);

console.log("---- filter ----");
const fromFilter = loadTimes.filter((t) => {
  const answer = t > 3000;
  console.log(`  t = ${t} → callback return ${answer} → tokri mein daala: ${answer ? t : "(kuch nahi)"}`);
  return answer;
});
console.log("filter ki tokri =", fromFilter);

// ---- map ----
//   t = 1200 → callback return false → tokri mein daala: false
//   t = 3500 → callback return true → tokri mein daala: true
//   t = 800 → callback return false → tokri mein daala: false
// map ki tokri    = [ false, true, false ]
// ---- filter ----
//   t = 1200 → callback return false → tokri mein daala: (kuch nahi)
//   t = 3500 → callback return true → tokri mein daala: 3500
//   t = 800 → callback return false → tokri mein daala: (kuch nahi)
// filter ki tokri = [ 3500 ]

// allback ne dono mein same return kiya: true. Par:

// Method	Return true mila, toh tokri mein kya daala?
// map	return value hi daal di → true
// filter	return ko sirf “haan/naa” signal maana → original item 3500 daala

// Aur t = 1200 (return false):

// Method	Tokri mein
// map	false daala (har round kuch na kuch daalta hai → same length)
// filter	kuch nahi daala (phenk diya → length kam)