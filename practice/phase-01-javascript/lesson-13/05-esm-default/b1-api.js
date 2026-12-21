// Ek file: 1 default + 2 named
export default function request(path) {
  return `GET ${BASE}${path}`;
}

export const BASE = "https://api.shop.com";
export const TIMEOUT = 5000;

// object ko export kana ho
export const obj = {

};

// default one
// export default {
//   url: "/cart",
//   add(item) {
//     return `Added: ${item}`;
//   },
// };