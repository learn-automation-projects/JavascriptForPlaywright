// Doubt check from Step 7
console.log(Number("")); //0

// Story (gate ka guard): Guard sirf ye check karta hai: “Haath mein kuch hai ya khaali haath?”
// Sirf 6 values “khaali haath” maani jaati hain. Inhe falsy kehte hain:
// false   0   ""   null   undefined   NaN

// The 6 falsy values (a few of them)
console.log(Boolean(0)); //false
console.log(Boolean("")); //false
console.log(Boolean(null)); //false
console.log(Boolean(NaN)); //false

// Inke alawa sab kuch truthy hai. Guard andar kya likha hai woh nahi padhta, bas dekhta hai
//  ki in 6 mein se hai ya nahi.
// Not in the list...
console.log(Boolean("0")); //true
console.log(Boolean("false")); //true
console.log(Boolean([])); //true