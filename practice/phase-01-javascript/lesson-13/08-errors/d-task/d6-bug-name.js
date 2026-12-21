// ============================================================
// Step 8 TASK – Bug 4   Folder: 08-errors\d-task   Run: node d6-bug-name.js
// Har bug file mein: pehle GUESS (run mat karo) → run → Actual → fix → save → dobara run → Actual (fix ke baad)
// ✅ lagane se pehle 2 check: (1) Guess/Expected = Actual?  (2) sirf wahi line badli jo bola tha?
// Fix rule: purani line delete mat karo – uske aage `// before:` likh ke comment karo.
// ============================================================

console.log("d6 shuru");

// before
// import { baseUrl } from "./d1-config.js"; // ← BUG yahan (line 10): d1 mein naam kya hai? dhyaan se dekho
import { baseURL as baseUrl } from "./d1-config.js"; 
console.log("(e)", baseUrl);

// ------------------------------------------------------------
// (e) Pehle yeh batao (1): "d6 shuru" print hoga ya nahi? (haan / nahi): nahi
//     Pehle yeh batao (2): error ka NAAM + MESSAGE kya hoga?
//     Guess:SyntaxError: The requested module './d1-config.js' does not provide an export named 'baseUrl'
//     Actual: (sirf error wali line copy karo)
// SyntaxError: The requested module './d1-config.js' does not provide an export named 'baseUrl'
//     ✅ / ❌:  ✅
//
//     Fix: SIRF line 10 badlo. Line 12 (console.log) ko MAT chhuo – woh `baseUrl` hi use karegi.
//          Hint: Step 4 mein naam badalne (rename) ka ESM tareeka seekha tha – wahi lagao.
//     Expected (fix ke baad):
//       d6 shuru
//       (e) https://staging.shop.com
//     Actual (fix ke baad):
// d6 shuru
// (e) https://staging.shop.com
//     ✅ / ❌:    ✅
//
// (f) Sirf socho: Bug 1–4 mein kin files mein "dN shuru" print hua, kin mein nahi? 
//     Error type (SyntaxError / ReferenceError / Error) se iska kya rishta hai? (1–2 lines)
//     Jawab:
// SyntaxError mein "dN shuru" print nahi hota, kyunki code execute hone se pehle hi parsing 
// fail ho jaati hai. ReferenceError aur Error mein code execution start ho chuka hota hai, 
// isliye error wali line se pehle ka "dN shuru" print ho sakta hai.
// ------------------------------------------------------------

/*
🧠 (f) – "shuru" print hoga ya nahi? Error ka NAAM nahi, error KAB aaya – woh decide karta hai

| Kab aaya                                                        | Bugs                                                        | "shuru" print? |
|-----------------------------------------------------------------|-------------------------------------------------------------|----------------|
| File chalne se PEHLE, jab ESM imports check hote hain           | Bug 2 (ERR_MODULE_NOT_FOUND), Bug 4 (SyntaxError ... export named) | ❌ Nahi   |
| (file mili? naam export hua?)                                   |                                                             |                |
| Line CHALTE waqt                                                | Bug 1 (require not defined), Bug 3 (__dirname not defined)  | ✅ Haan         |

Better Jawab: "ESM pehle saare imports check karta hai. Import mein dikkat (file nahi mili / naam export nahi hua)
ho to koi line nahi chalti (Bug 2, 4). ReferenceError line chalte waqt aata hai, isliye upar ki lines chal jaati hain (Bug 1, 3)."
*/
