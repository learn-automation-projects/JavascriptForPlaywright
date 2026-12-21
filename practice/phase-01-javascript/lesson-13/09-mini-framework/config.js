// config.js – poore framework ki settings (ek hi jagah)
export const config = {
  baseURL: "https://staging.shop.com",
  timeout: 30000,
};

/*
📖 Samjho (Step 9A – config.js)
- baseURL sirf EK jagah likha hai. Staging se QA pe jaana ho to sirf yeh file badlo – saare tests ko naya value mil jaayega.
- Named export `config` – pages aur tests dono ise import karte hain.
- Cache (Step 7): kitni bhi files import karein, yeh file EK hi baar chalti hai, sabko SAME object milta hai.
*/
