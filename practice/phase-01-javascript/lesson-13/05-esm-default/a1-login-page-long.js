// V1 (LONG): pehle object banao, phir NEECHE use default export karo
const loginPage = {
  url: "/login",
  fill(email) {
    return `Filled ${email}`;
  },
};

export default loginPage;
