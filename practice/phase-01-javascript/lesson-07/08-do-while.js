// (a) Condition is false from the very start
let x = 10;
while (x < 5) {
  console.log("while ran");
}
do {
  console.log("do..while ran");
} while (x < 5);



// (b) Reading pages of a report (pagination)
let totalPages = 0;
let page = 1;
do {
  console.log("Reading page " + page);
  page++;
} while (page <= totalPages);
console.log("Pages done");

// Reading page 1, 2, 3