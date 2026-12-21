// default pehle (bina { }), phir comma, phir named ({ } ke andar)
import request, { BASE, TIMEOUT } from "./b1-api.js";
import * as api from "./b1-api.js";

console.log("default:", request("/users"));
console.log("named  :", BASE, TIMEOUT);
console.log("sab    :", api);
