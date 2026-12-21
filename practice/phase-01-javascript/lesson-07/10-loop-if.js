const rows = [
    { name: "Ravi", status: "Active" },
    { name: "Asha", status: "Blocked" },
    { name: "", status: "Active" },        // bad data: empty name
    { name: "John", status: "Active" },
];

let activeCount = 0;
for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (!row.name) {
        console.log(`Row ${i}: empty name, skipping`);
        continue;
    }
    if (row.status === "Blocked") {
        console.log(`Row ${i}: ${row.name} is blocked`);
        continue;
    }
    activeCount++;
    console.log(`Row ${i}: ${row.name} OK`);
}
console.log("Active users: " + activeCount);

// Row 0: Ravi OK : activeCount> 1
// Row 1: Asha is blocked : activeCount> 1
// Row 2: empty name, skipping : activeCount> 1
// Row 3: John OK : activeCount> 1+1 = 2
// Active users: 2

const scores = [45, 80, 92, 30];
let passed = 0;
for (const score of scores) {
    if (score >= 50) {
        passed++;
    }
}
console.log("Passed : " + passed);
