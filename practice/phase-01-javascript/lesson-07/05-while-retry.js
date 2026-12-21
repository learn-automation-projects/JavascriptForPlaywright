// let attempt = 1;            // init: BEFORE the loop
// while (attempt <= 3) {      // condition: only this inside ( )
//   console.log("Attempt " + attempt);
//   attempt++;                // update: INSIDE the body (forget it → loop never ends!)
// }

//****************************************************************/
const readyAtAttempt = 10;   // fake: server becomes ready on the 3rd try
const maxAttempts = 5;
let attempt = 1;
let isReady = false;

while (attempt <= maxAttempts) { //1 2 3 4 5
  console.log("Attempt " + attempt + ": checking server...");
  if (attempt === readyAtAttempt) { // 3
    isReady = true;
    console.log("Server is up ✅");
    break;
  }
  attempt++;
}

console.log("isReady = " + isReady + ", attempt = " + attempt); //isReady = true, attempt = 3
if (!isReady) {
  console.log("Server never came up ❌");
}

// Round	attempt	While condition	attempt === readyAtAttempt	isReady	Break?
// 1	1	true	false	false	No
// 2	2	true	false	false	No
// 3	3	true	true	true	Yes