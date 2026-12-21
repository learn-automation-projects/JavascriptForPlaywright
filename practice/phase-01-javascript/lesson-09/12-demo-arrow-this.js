// Lesson 1.9 - Step 12 DEMO: sirf run karo aur dekho (koi sawaal nahi)
// Har demo mein hum `this` ko KHUD print karke dekhenge ki woh asal mein kya hai.

// ================= DEMO 1: normal function method =================
const user1 = {
  name: "Asha",
  show: function () {
    console.log("DEMO 1 → this =", this);
  },
};
user1.show();
//DEMO 1 → this = { name: 'Asha', show: [Function: show] }

// ================= DEMO 2: arrow method =================
const user2 = {
  name: "Asha",
  show: () => {
    console.log("DEMO 2 → this =", this);
  },
};
user2.show();

// File ke bahar (top level) wala this kya hai? {}
// Node mein file ke top pe this ek khaali object {} hota hai default.
console.log("FILE TOP → this =", this);
//DEMO 2 → this = {}
//FILE TOP → this = {}

// ================= DEMO 3: method ke andar NORMAL callback =================
const page3 = {
  name: "LoginPage",
  openLater: function () {
    console.log("DEMO 3 → openLater ke andar this.name =", this.name);
    setTimeout(function () {
      console.log("DEMO 3 → normal callback ke andar this.name =", this.name);
    }, 0);
  },
};
page3.openLater();

// ================= DEMO 4: method ke andar ARROW callback =================
const page4 = {
  name: "LoginPage",
  openLater: function () {
    console.log("DEMO 4 → openLater ke andar this.name =", this.name);
    setTimeout(() => {
      console.log("DEMO 4 → arrow callback ke andar this.name =", this.name);
    }, 0);
  },
};
page4.openLater();

// DEMO 3 → openLater ke andar this.name = LoginPage
// DEMO 4 → openLater ke andar this.name = LoginPage
// DEMO 3 → normal callback ke andar this.name = undefined
// DEMO 4 → arrow callback ke andar this.name = LoginPage

// 55 line> ek normal function hai. Usko setTimeout baad mein bina dot ke chalata hai. Normal function ka this dot se aata hai, aur dot nahi hai, to this = page3 nahi. Isliye this.name = undefined. (Step 11 jaisa.)
// 56 line> arrow hai. Arrow apna this banata hi nahi, woh bahar wale ka leta hai. Bahar kaun hai? openLater, jiska this = page4 (line C mein dekha). To (D) ka this bhi page4, aur this.name = LoginPage.