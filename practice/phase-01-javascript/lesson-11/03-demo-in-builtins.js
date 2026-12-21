// Lesson 1.11 - Step 3 DOUBT DEMO: "in" kin built-in naamon pe true deta hai?

const settings = { headless: false };

// 1) JS har object ko ek "common toolbox" deta hai. Uski list print karo:
const toolbox = Object.getOwnPropertyNames(Object.prototype);
console.log("1) toolbox:", toolbox);

// 2) Har naam pe "in" aur "hasOwn" dono check karo
for (const name of toolbox) {
  console.log("2)", name.padEnd(22), "in →", name in settings, "| hasOwn →", Object.hasOwn(settings, name));
}

// 3) Array ki apni toolbox alag (bigger) hai: map, filter, push, length...
const browsers = ["chromium"];
console.log("3) 'map' in browsers   :", "map" in browsers);
console.log("3) 'length' in browsers:", "length" in browsers);

// 4) ⚠️ Real bug: role ka naam bahar se aaya (URL / test data / user input)
const permissions = { admin: "full", viewer: "read" };
const role = "constructor";
console.log("4) in     → allowed?", role in permissions);              // ⚠️ true (galat!)
console.log("4) hasOwn → allowed?", Object.hasOwn(permissions, role)); // false (sahi)


// 1) toolbox: [
//   'constructor',
//   '__defineGetter__',
//   '__defineSetter__',
//   'hasOwnProperty',
//   '__lookupGetter__',
//   '__lookupSetter__',
//   'isPrototypeOf',
//   'propertyIsEnumerable',
//   'toString',
//   'valueOf',
//   '__proto__',
//   'toLocaleString'
// ]
// 2) constructor            in → true | hasOwn → false
// 2) __defineGetter__       in → true | hasOwn → false
// 2) __defineSetter__       in → true | hasOwn → false
// 2) hasOwnProperty         in → true | hasOwn → false
// 2) __lookupGetter__       in → true | hasOwn → false
// 2) __lookupSetter__       in → true | hasOwn → false
// 2) isPrototypeOf          in → true | hasOwn → false
// 2) propertyIsEnumerable   in → true | hasOwn → false
// 2) toString               in → true | hasOwn → false
// 2) valueOf                in → true | hasOwn → false
// 2) __proto__              in → true | hasOwn → false
// 2) toLocaleString         in → true | hasOwn → false
// 3) 'map' in browsers   : true
// 3) 'length' in browsers: true
// 4) in     → allowed? true
// 4) hasOwn → allowed? false

// Yaad rakhne layak naam (baaki 12 mein se kabhi kabhi hi dikhenge): 
// toString, valueOf, constructor, hasOwnProperty, __proto__.