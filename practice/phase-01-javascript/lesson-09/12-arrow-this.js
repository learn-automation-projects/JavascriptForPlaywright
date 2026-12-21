// Lesson 1.9 - Step 12: arrow function ka apna `this` nahi hota
// RULE: Guess (run se pehle) → Actual (run ke baad, screen se exact copy) → ✅ ya ❌ → Why

// ---------- Part 1: arrow ko METHOD banaya ----------
const user = {
  name: "Asha",
  greetNormal: function () {
    return `Normal: ${this.name}`;     // normal function → this = dot se pehle wala
  },
  greetArrow: () => {
    return `Arrow: ${this.name}`;      // arrow → apna this nahi, BAHAR se leta hai
  },
};

console.log(user.greetNormal());       // line 1
console.log(user.greetArrow());        // line 2 ⚠️

// (a) Output (2 lines) ⚠️ line 2 dhyan se: dono mein dot se pehle user hai, phir bhi...
//   Guess:
//  Normal: Asha
//  Arrow: undefined

//   Actual:
//  Normal: Asha
//  Arrow: undefined

//   ✅ / ❌ :✅ 

// (b) Line 2 mein Asha kyun NAHI aaya, jabki dot se pehle user hai? (1 line)
//     Hint: arrow apna this banata hi nahi. Woh this kahan se leta hai?
//   Why: kuki arrow function kathis nhi hota and  voupper wale FUNCTION ko use karta hai but upper 
// koi user defined object nhi hai to node ka default object {} use karta hai and usme name naam ki property
// nhi hai to undefined dega


// ---------- Part 2: arrow ka FAYDA (method ke ANDAR callback) ----------
const loginPage = {
  name: "LoginPage",
  openLater: function () {             // normal method → this = loginPage
    setTimeout(() => {                 // arrow callback → this BAHAR (openLater) se leta hai
      console.log(`Opened: ${this.name}`);
    }, 0);
  },
};

loginPage.openLater();                 // line 3 (callback baad mein chalega, Step 9A)
//Opened: LoginPage

// (c) Line 3 ka output (1 line). Guess, phir run.
//     Socho: Step 11 mein setTimeout/runStep bina dot ke chalata tha aur this kho jaata tha.
//     Yahan callback ARROW hai. Arrow ka this kahan se aayega?
//   Guess:
//  Opened: LoginPage
//   Actual:
//  Opened: LoginPage
//   ✅ / ❌ : ✅ 
//   Why: (1 line)kuki arrow function ka this nhi hota and vo upper wale function openLater
// and openlater ka this loginPage object hai and iski property
// use karta hai to callback function ke upper object loginpage hai and uski propertu name
// LoginPage hai to vo le raha hai callback function
