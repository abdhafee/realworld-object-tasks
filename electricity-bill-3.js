console.log("==================== 3. Electricity Bill Management ====================");
console.log('');

let customers = {
    customer1: {
        name: "Hafeel",
        units: 50
    },

    customer2: {
        name: "Ahmed",
        units: 120
    },

    customer3: {
        name: "Rizwan",
        units: 25
    },

    customer4: {
        name: "Nimal",
        units: 180
    },

    customer5: {
        name: "Fathima",
        units: 90
    }
};

let bill = 0;
let surcharge = 0;
let totalBill = 0;

for (let customer in customers) {

    let units = customers[customer].units;

    if (units <= 30) {

        bill = units * 10;

    } else if (units <= 100) {

        bill = (30 * 10) + ((units - 30) * 15);

    } else {

        bill = (30 * 10) + (70 * 15) + ((units - 100) * 20);
    }

    surcharge = 0;

    if (bill > 2000) {

        surcharge = bill * 0.05;
    }

    totalBill = bill + surcharge;

    console.log(`Customer Name : ${customers[customer].name}`);
    console.log(`Units Consumed : ${units}`);
    console.log(`Electricity Bill : Rs.${bill}`);
    console.log(`Surcharge : Rs.${surcharge}`);
    console.log(`Total Bill : Rs.${totalBill}`);
    console.log("-----------------------------------------");
}