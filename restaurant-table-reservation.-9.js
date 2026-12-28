console.log("================= 09 RESTAURANT TABLE RESERVATION ====================");
console.log("");

const readline = require('readline-sync');

let tables = {
    table1: { tableNo: 1, capacity: 2, availability: true },
    table2: { tableNo: 2, capacity: 4, availability: true },
    table3: { tableNo: 3, capacity: 6, availability: false },
    table4: { tableNo: 4, capacity: 8, availability: true },
    table5: { tableNo: 5, capacity: 4, availability: false },
    table6: { tableNo: 6, capacity: 10, availability: true }
};

let persons = readline.questionInt("Enter Number of Persons: ");

let found = false;

console.log("");
console.log("Suitable Available Tables:");
console.log("");

for (let key in tables) {

    if (tables[key].capacity >= persons && tables[key].availability == true) {

        console.log("Table Number: " + tables[key].tableNo);
        console.log("Seating Capacity: " + tables[key].capacity);
        console.log("Availability: Available");

        console.log("");

        found = true;
        break;
    }
}

if (found == false) {
    console.log("No Table Available");
}